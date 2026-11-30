// ─────────────────────────────────────────────────────────────────────────────
// SvgSection — Section Dividers, Railings, Demarcations & Labels
// Renders architectural section boundaries and labels in the theatre map.
// ─────────────────────────────────────────────────────────────────────────────

import { memo } from 'react'
import type { VenueSection } from '@/types/venue'
import { CATEGORY_THEMES } from './themeColors'

export interface SvgSectionProps {
  sections: VenueSection[]
  svgWidth: number
}

export const SvgSection = memo<SvgSectionProps>(({ sections, svgWidth }) => {
  const centerX = svgWidth / 2

  return (
    <g className="sections-layer select-none pointer-events-none">
      {sections.map((section) => {
        const theme = CATEGORY_THEMES[section.category]
        const isBoxSection = section.id.includes('box')
        const isLeftBox = section.id.includes('left')

        // 1. Royal Box Enclosures
        if (isBoxSection) {
          const firstSeat = section.rows[0]?.seats[0]
          if (!firstSeat) return null

          const boxX = isLeftBox ? 85 : svgWidth - 175
          const boxY = firstSeat.y - 35
          const boxWidth = 90
          const boxHeight = 85

          return (
            <g key={section.id} className="royal-box-enclosure opacity-85">
              <rect
                x={boxX}
                y={boxY}
                width={boxWidth}
                height={boxHeight}
                rx="10"
                fill="#141722"
                fillOpacity="0.8"
                stroke={theme.fillColor}
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text
                x={boxX + boxWidth / 2}
                y={boxY - 8}
                textAnchor="middle"
                className="text-[9px] font-bold uppercase tracking-wider fill-amber-300"
              >
                {section.name}
              </text>
            </g>
          )
        }

        // 2. Normal Tiered Sections: Compute bounding arc or header
        const allSeats = section.rows.flatMap((r) => r.seats.filter((s) => !s.isAisle))
        if (allSeats.length === 0) return null

        const minRowY = Math.min(...allSeats.map((s) => s.y))
        const maxRowY = Math.max(...allSeats.map((s) => s.y))
        const minRowX = Math.min(...allSeats.map((s) => s.x))
        const maxRowX = Math.max(...allSeats.map((s) => s.x))

        const sectionTopY = minRowY - 20
        const sectionBottomY = maxRowY + 16

        return (
          <g key={section.id} className="tiered-section-meta">
            {/* Divider Railing above the section if not the very front orchestra */}
            {sectionTopY > 260 && (
              <g className="section-divider opacity-40">
                <path
                  d={`M ${Math.max(60, minRowX - 30)} ${sectionTopY} Q ${centerX} ${sectionTopY + 22} ${Math.min(
                    svgWidth - 60,
                    maxRowX + 30
                  )} ${sectionTopY}`}
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
              </g>
            )}

            {/* Subtle Section Name Heading */}
            <g className="section-label-group">
              <rect
                x={centerX - 110}
                y={sectionTopY - 7}
                width="220"
                height="15"
                rx="7"
                fill="#0A0C14"
                fillOpacity="0.85"
                stroke="#1E293B"
                strokeWidth="0.8"
              />
              <text
                x={centerX}
                y={sectionTopY + 4}
                textAnchor="middle"
                className="text-[9px] uppercase tracking-[0.2em] font-semibold"
                fill={theme.fillColor}
              >
                {section.name}
              </text>
            </g>

            {/* Demarcation line below the section */}
            <path
              d={`M ${minRowX - 15} ${sectionBottomY} Q ${centerX} ${sectionBottomY + 18} ${maxRowX + 15} ${sectionBottomY}`}
              fill="none"
              stroke="#334155"
              strokeWidth="0.6"
              strokeDasharray="2 4"
              opacity="0.3"
            />
          </g>
        )
      })}
    </g>
  )
})

SvgSection.displayName = 'SvgSection'
