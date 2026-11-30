// ─────────────────────────────────────────────────────────────────────────────
// ZoomControls — Interactive Map Camera Toolbar
// Provides Zoom In, Zoom Out, Fit to Screen, and Reset View controls.
// ─────────────────────────────────────────────────────────────────────────────

import { memo } from 'react'
import { Plus, Minus, RotateCcw, Maximize2 } from 'lucide-react'

export interface ZoomControlsProps {
  zoom: number
  minZoom: number
  maxZoom: number
  isDefaultView: boolean
  onZoomIn: () => void
  onZoomOut: () => void
  onFitToScreen: () => void
  onResetView: () => void
}

export const ZoomControls = memo<ZoomControlsProps>(
  ({
    zoom,
    minZoom,
    maxZoom,
    isDefaultView,
    onZoomIn,
    onZoomOut,
    onFitToScreen,
    onResetView,
  }) => {
    const formattedZoom = `${Math.round(zoom * 100)}%`
    const isAtMin = zoom <= minZoom + 0.01
    const isAtMax = zoom >= maxZoom - 0.01

    return (
      <div
        className="flex items-center gap-1 rounded-2xl border border-neutral-800/90 bg-neutral-950/90 p-1.5 shadow-2xl backdrop-blur-xl select-none"
        onPointerDown={(e) => e.stopPropagation()}
        role="toolbar"
        aria-label="Seating Map Zoom and View Controls"
      >
        <button
          type="button"
          onClick={onZoomOut}
          disabled={isAtMin}
          className="rounded-xl p-2 text-neutral-300 hover:text-amber-300 hover:bg-neutral-800/80 disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-neutral-300 transition-colors cursor-pointer disabled:cursor-not-allowed"
          title="Zoom Out"
          aria-label="Zoom Out"
        >
          <Minus className="w-4 h-4" />
        </button>

        <span
          className="min-w-12 text-center text-xs font-mono font-semibold text-neutral-200 tabular-nums"
          aria-live="polite"
        >
          {formattedZoom}
        </span>

        <button
          type="button"
          onClick={onZoomIn}
          disabled={isAtMax}
          className="rounded-xl p-2 text-neutral-300 hover:text-amber-300 hover:bg-neutral-800/80 disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-neutral-300 transition-colors cursor-pointer disabled:cursor-not-allowed"
          title="Zoom In"
          aria-label="Zoom In"
        >
          <Plus className="w-4 h-4" />
        </button>

        <div className="h-5 w-px bg-neutral-800 mx-0.5" />

        <button
          type="button"
          onClick={onFitToScreen}
          className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-neutral-300 hover:text-amber-300 hover:bg-neutral-800/80 transition-colors cursor-pointer"
          title="Fit Auditorium to Screen"
          aria-label="Fit to Screen"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Fit</span>
        </button>

        <button
          type="button"
          onClick={onResetView}
          disabled={isDefaultView}
          className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-neutral-300 hover:text-amber-300 hover:bg-neutral-800/80 disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-neutral-300 transition-colors cursor-pointer disabled:cursor-not-allowed"
          title="Reset View (100%)"
          aria-label="Reset View"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>
    )
  }
)

ZoomControls.displayName = 'ZoomControls'
