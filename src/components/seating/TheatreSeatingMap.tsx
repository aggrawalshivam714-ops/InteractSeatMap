// ─────────────────────────────────────────────────────────────────────────────
// TheatreSeatingMap — Main Interactive Zoomable & Pannable SVG Seating Map
// Uses SVG viewBox camera transforms + memoized scene for 60fps performance.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useMemo, useCallback } from 'react'
import { Move } from 'lucide-react'
import type { VenueLayout, VenueSeat, SeatCategory } from '@/types/venue'
import { getVenueForShow } from '@/data/venues'
import { useBookingStore } from '@/stores/useBookingStore'
import { useMapCamera } from '@/hooks/useMapCamera'
import { SvgAuditoriumScene } from './SvgAuditoriumScene'
import { SeatTooltip } from './SeatTooltip'
import { SeatingMapLegend, CategoryStat } from './SeatingMapLegend'
import { ZoomControls } from './ZoomControls'

export interface TheatreSeatingMapProps {
  /** Optional venue layout override. If omitted, derives from selectedShow in booking store. */
  venue?: VenueLayout
  /** Callback when user selects or deselects a seat */
  onSeatClick?: (seat: VenueSeat, sectionName: string) => void
  /** ClassName override for the wrapper container */
  className?: string
  /** Whether to show the integrated category & status legend (default true) */
  showLegend?: boolean
}

export const TheatreSeatingMap: React.FC<TheatreSeatingMapProps> = ({
  venue: propVenue,
  onSeatClick,
  className = '',
  showLegend = true,
}) => {
  // Booking store connection
  const selectedShow = useBookingStore((state) => state.selectedShow)
  const selectedSeatIds = useBookingStore((state) => state.selectedSeatIds)
  const toggleSeat = useBookingStore((state) => state.toggleSeat)
  const holdExpiresAt = useBookingStore((state) => state.holdExpiresAt)

  // Determine active venue from props or selected show
  const venue = useMemo(() => {
    return propVenue || getVenueForShow(selectedShow)
  }, [propVenue, selectedShow])

  // Interactive SVG viewBox camera controller
  const {
    viewportRef,
    svgRef,
    camera,
    viewBoxString,
    isPanning,
    minZoom,
    maxZoom,
    zoomIn,
    zoomOut,
    resetView,
    fitToScreen,
    shouldSuppressClick,
    svgPointToContainerPoint,
    pointerHandlers,
  } = useMapCamera({
    baseWidth: venue.svgViewBox.width,
    baseHeight: venue.svgViewBox.height,
    minZoom: 0.75,
    maxZoom: 3.5,
    zoomStep: 0.35,
    venueKey: venue.id,
  })

  // Category filter state ('all' or specific SeatCategory)
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<SeatCategory | 'all'>('all')

  // Hover state for interactive tooltip
  const [hoveredState, setHoveredState] = useState<{
    seat: VenueSeat | null
    sectionName: string | null
    position: { x: number; y: number } | null
  }>({
    seat: null,
    sectionName: null,
    position: null,
  })

  // Container dimensions for tooltip clamping
  const [containerDimensions, setContainerDimensions] = useState({ width: 1000, height: 750 })

  // Compute live category statistics from venue dataset
  const categoryStats = useMemo(() => {
    const stats: Record<SeatCategory, CategoryStat> = {
      premium: { category: 'premium', name: 'Premium', minPrice: Infinity, maxPrice: 0, totalSeats: 0, availableSeats: 0 },
      gold: { category: 'gold', name: 'Gold', minPrice: Infinity, maxPrice: 0, totalSeats: 0, availableSeats: 0 },
      silver: { category: 'silver', name: 'Silver', minPrice: Infinity, maxPrice: 0, totalSeats: 0, availableSeats: 0 },
      balcony: { category: 'balcony', name: 'Balcony', minPrice: Infinity, maxPrice: 0, totalSeats: 0, availableSeats: 0 },
    }

    for (const section of venue.sections) {
      for (const row of section.rows) {
        for (const seat of row.seats) {
          if (seat.isAisle || seat.isBlocked) continue

          const cat = seat.category
          const stat = stats[cat]
          if (!stat) continue

          stat.totalSeats++
          if (seat.basePrice < stat.minPrice) stat.minPrice = seat.basePrice
          if (seat.basePrice > stat.maxPrice) stat.maxPrice = seat.basePrice

          const isAvailable = seat.status === 'available' || seat.status === 'accessible'
          if (isAvailable && !selectedSeatIds.includes(seat.id)) {
            stat.availableSeats++
          }
        }
      }
    }

    // Fix minPrice if zero seats
    for (const key of Object.keys(stats) as SeatCategory[]) {
      if (stats[key].minPrice === Infinity) stats[key].minPrice = 0
    }

    return stats
  }, [venue, selectedSeatIds])

  // Total available bookable seats
  const totalAvailable = useMemo(() => {
    return Object.values(categoryStats).reduce((acc, curr) => acc + curr.availableSeats, 0)
  }, [categoryStats])

  // Seat interaction handlers (preserving clicks & suppressing accidental drag clicks)
  const handleSeatClick = useCallback(
    (seat: VenueSeat, sectionName: string) => {
      if (shouldSuppressClick()) return
      toggleSeat(seat.id)
      onSeatClick?.(seat, sectionName)
    },
    [shouldSuppressClick, toggleSeat, onSeatClick]
  )

  const handleSeatEnter = useCallback(
    (seat: VenueSeat, sectionName: string) => {
      if (isPanning) return

      const containerEl = viewportRef.current
      const pos = svgPointToContainerPoint(seat.x, seat.y)

      if (containerEl && pos) {
        const containerRect = containerEl.getBoundingClientRect()
        setContainerDimensions({
          width: containerRect.width,
          height: containerRect.height,
        })

        setHoveredState({
          seat,
          sectionName,
          position: pos,
        })
      }
    },
    [isPanning, viewportRef, svgPointToContainerPoint]
  )

  const handleSeatLeave = useCallback(() => {
    setHoveredState({ seat: null, sectionName: null, position: null })
  }, [])

  const isCartHolding = Boolean(holdExpiresAt)
  const isDefaultView =
    Math.abs(camera.zoom - 1) < 0.01 &&
    Math.abs(camera.x) < 1 &&
    Math.abs(camera.y) < 1

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Category & Status Legend */}
      {showLegend && (
        <SeatingMapLegend
          categoryStats={categoryStats}
          activeCategoryFilter={activeCategoryFilter}
          onSelectCategoryFilter={setActiveCategoryFilter}
          totalAvailable={totalAvailable}
          selectedCount={selectedSeatIds.length}
        />
      )}

      {/* Interactive Zoomable & Pannable SVG Map Viewport */}
      <div
        ref={viewportRef}
        {...pointerHandlers}
        style={{ touchAction: 'none' }}
        className={`relative w-full overflow-hidden rounded-3xl border border-neutral-800/80 bg-radial from-[#12141D] to-[#0A0B10] p-3 sm:p-6 shadow-2xl backdrop-blur-xl select-none ${
          isPanning ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Floating Zoom & View Controls */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20">
          <ZoomControls
            zoom={camera.zoom}
            minZoom={minZoom}
            maxZoom={maxZoom}
            isDefaultView={isDefaultView}
            onZoomIn={zoomIn}
            onZoomOut={zoomOut}
            onFitToScreen={fitToScreen}
            onResetView={resetView}
          />
        </div>

        {/* Subtle Navigation Hint Pill */}
        <div
          className="hidden sm:flex items-center gap-1.5 absolute bottom-4 left-4 z-20 rounded-xl border border-neutral-800/80 bg-neutral-950/75 px-3 py-1.5 text-[11px] text-neutral-400 backdrop-blur-md pointer-events-none"
          aria-hidden="true"
        >
          <Move className="w-3 h-3 text-amber-400/80" />
          <span>Scroll or pinch to zoom • Drag to pan</span>
        </div>

        {/* Responsive SVG Seating Chart */}
        <div className="relative flex justify-center items-center w-full h-[460px] sm:h-[580px] lg:h-[680px]">
          <svg
            ref={svgRef}
            viewBox={viewBoxString}
            className="w-full h-full select-none block"
            preserveAspectRatio="xMidYMid meet"
            aria-label={`Interactive Seating Chart for ${venue.venueName} - ${venue.hallName}`}
          >
            <SvgAuditoriumScene
              venue={venue}
              selectedSeatIds={selectedSeatIds}
              activeCategoryFilter={activeCategoryFilter}
              hoveredSeatId={isPanning ? null : hoveredState.seat?.id ?? null}
              isCartHolding={isCartHolding}
              onSeatClick={handleSeatClick}
              onSeatEnter={handleSeatEnter}
              onSeatLeave={handleSeatLeave}
              onSeatFocus={handleSeatEnter}
              onSeatBlur={handleSeatLeave}
            />
          </svg>
        </div>

        {/* Live Hover Seat Floating Tooltip Card (hidden during active pan) */}
        {!isPanning && (
          <SeatTooltip
            seat={hoveredState.seat}
            sectionName={hoveredState.sectionName}
            position={hoveredState.position}
            containerWidth={containerDimensions.width}
            containerHeight={containerDimensions.height}
            isSelected={hoveredState.seat ? selectedSeatIds.includes(hoveredState.seat.id) : false}
            isHeld={isCartHolding && hoveredState.seat ? selectedSeatIds.includes(hoveredState.seat.id) : false}
          />
        )}
      </div>
    </div>
  )
}
