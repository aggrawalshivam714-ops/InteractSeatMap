// ─────────────────────────────────────────────────────────────────────────────
// SvgAuditoriumScene — Memoized Inner SVG Scene
// Isolates static/seat SVG rendering from camera viewBox updates so zooming
// and panning at 60fps never re-renders individual seats.
// ─────────────────────────────────────────────────────────────────────────────

import React, { memo } from 'react'
import type { VenueLayout, VenueSeat, SeatCategory } from '@/types/venue'
import { SvgStage } from './SvgStage'
import { SvgSection } from './SvgSection'
import { SvgRowLabels } from './SvgRowLabels'
import { SvgAisles } from './SvgAisles'
import { SvgSeat } from './SvgSeat'

export interface SvgAuditoriumSceneProps {
  venue: VenueLayout
  selectedSeatIds: string[]
  activeCategoryFilter: SeatCategory | 'all'
  hoveredSeatId: string | null
  isCartHolding: boolean
  onSeatClick: (seat: VenueSeat, sectionName: string) => void
  onSeatEnter: (seat: VenueSeat, sectionName: string, event: React.MouseEvent<SVGGElement>) => void
  onSeatLeave: () => void
  onSeatFocus: (seat: VenueSeat, sectionName: string, event: React.FocusEvent<SVGGElement>) => void
  onSeatBlur: () => void
}

export const SvgAuditoriumScene = memo<SvgAuditoriumSceneProps>(
  ({
    venue,
    selectedSeatIds,
    activeCategoryFilter,
    hoveredSeatId,
    isCartHolding,
    onSeatClick,
    onSeatEnter,
    onSeatLeave,
    onSeatFocus,
    onSeatBlur,
  }) => {
    return (
      <>
        {/* SVG Background Definitions & Ambience Shading */}
        <defs>
          <radialGradient id="theatreAmbienceSpotlight" cx="50%" cy="10%" r="85%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.08" />
            <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.03" />
            <stop offset="90%" stopColor="#0B0D14" stopOpacity="0" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle Stage Ambience Gradient Fill */}
        <rect
          width={venue.svgViewBox.width}
          height={venue.svgViewBox.height}
          fill="url(#theatreAmbienceSpotlight)"
          rx="24"
        />

        {/* 1. Stage Component */}
        <SvgStage stage={venue.stage} svgWidth={venue.svgViewBox.width} />

        {/* 2. Section Boundaries, Railings & Titles */}
        <SvgSection sections={venue.sections} svgWidth={venue.svgViewBox.width} />

        {/* 3. Row Left & Right Flank Letter Labels */}
        <SvgRowLabels sections={venue.sections} />

        {/* 4. Floor Plan Aisle Walking Corridor Guides */}
        <SvgAisles sections={venue.sections} />

        {/* 5. Interactive Seats Layer */}
        <g className="seats-layer">
          {venue.sections.map((section) =>
            section.rows.map((row) =>
              row.seats.map((seat) => {
                if (seat.isAisle) return null

                const isSelected = selectedSeatIds.includes(seat.id)
                const isDimmed =
                  activeCategoryFilter !== 'all' &&
                  seat.category !== activeCategoryFilter &&
                  !isSelected
                const isHovered = hoveredSeatId === seat.id

                return (
                  <SvgSeat
                    key={seat.id}
                    seat={seat}
                    sectionName={section.name}
                    isSelected={isSelected}
                    isHeld={isCartHolding && isSelected}
                    isDimmed={isDimmed}
                    isHovered={isHovered}
                    onClick={onSeatClick}
                    onMouseEnter={onSeatEnter}
                    onMouseLeave={onSeatLeave}
                    onFocus={onSeatFocus}
                    onBlur={onSeatBlur}
                  />
                )
              })
            )
          )}
        </g>
      </>
    )
  }
)

SvgAuditoriumScene.displayName = 'SvgAuditoriumScene'
