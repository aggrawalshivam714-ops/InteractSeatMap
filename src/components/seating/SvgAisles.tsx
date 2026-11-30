// ─────────────────────────────────────────────────────────────────────────────
// SvgAisles — Architectural Floor Plan Aisle Walking Paths
// Renders subtle aisle corridor guides through the theatre auditorium.
// ─────────────────────────────────────────────────────────────────────────────

import { memo } from 'react'
import type { VenueSection } from '@/types/venue'

export interface SvgAislesProps {
  sections: VenueSection[]
}

export const SvgAisles = memo<SvgAislesProps>(({ sections }) => {
  return (
    <g className="aisles-layer pointer-events-none select-none opacity-25">
      {sections.map((section) =>
        section.rows.map((row) => {
          if (!row.aisleAfterSeat || row.aisleAfterSeat.length === 0) return null

          return row.aisleAfterSeat.map((afterSeatNum) => {
            const seatBefore = row.seats.find((s) => s.number === afterSeatNum && !s.isAisle)
            const seatAfter = row.seats.find((s) => s.number === afterSeatNum + 1 && !s.isAisle)

            if (!seatBefore || !seatAfter) return null

            const midX = (seatBefore.x + seatAfter.x) / 2
            const midY = (seatBefore.y + seatAfter.y) / 2

            return (
              <g key={`${row.id}-aisle-${afterSeatNum}`} className="aisle-marker">
                {/* Subtle corridor pathway tick */}
                <line
                  x1={midX}
                  y1={midY - 7}
                  x2={midX}
                  y2={midY + 7}
                  stroke="#64748B"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
              </g>
            )
          })
        })
      )}
    </g>
  )
})

SvgAisles.displayName = 'SvgAisles'
