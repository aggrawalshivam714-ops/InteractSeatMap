// ─────────────────────────────────────────────────────────────────────────────
// SvgRowLabels — Left and Right Flank Row Identifiers
// Renders Row letters (A, B, C, etc.) flanking each seating row.
// ─────────────────────────────────────────────────────────────────────────────

import { memo } from 'react'
import type { VenueSection } from '@/types/venue'

export interface SvgRowLabelsProps {
  sections: VenueSection[]
}

export const SvgRowLabels = memo<SvgRowLabelsProps>(({ sections }) => {
  return (
    <g className="row-labels-layer pointer-events-none select-none">
      {sections.map((section) =>
        section.rows.map((row) => {
          // Exclude box rows from flank letter markers
          if (row.arrangement === 'box' || row.arrangement === 'angled') {
            return null
          }

          const bookableSeats = row.seats.filter((s) => !s.isAisle)
          if (bookableSeats.length === 0) return null

          const leftSeat = bookableSeats[0]
          const rightSeat = bookableSeats[bookableSeats.length - 1]

          const leftX = leftSeat.x - 22
          const leftY = leftSeat.y + 3.5
          const rightX = rightSeat.x + 22
          const rightY = rightSeat.y + 3.5

          return (
            <g key={row.id} className="row-flank-marker font-mono text-[9.5px] font-bold fill-neutral-400">
              {/* Left Flank Letter Badge */}
              <circle
                cx={leftX}
                cy={leftY - 3.5}
                r="8.5"
                fill="#121520"
                stroke="#2B3347"
                strokeWidth="0.8"
                opacity="0.85"
              />
              <text x={leftX} y={leftY} textAnchor="middle" className="fill-amber-300/80">
                {row.label}
              </text>

              {/* Right Flank Letter Badge */}
              <circle
                cx={rightX}
                cy={rightY - 3.5}
                r="8.5"
                fill="#121520"
                stroke="#2B3347"
                strokeWidth="0.8"
                opacity="0.85"
              />
              <text x={rightX} y={rightY} textAnchor="middle" className="fill-amber-300/80">
                {row.label}
              </text>
            </g>
          )
        })
      )}
    </g>
  )
})

SvgRowLabels.displayName = 'SvgRowLabels'
