// ─────────────────────────────────────────────────────────────────────────────
// SvgSeat — Individually Interactive Theatre Chair SVG Element
// Memoized component for high-performance rendering of 400+ seats.
// ─────────────────────────────────────────────────────────────────────────────

import React, { memo } from 'react'
import type { VenueSeat } from '@/types/venue'
import { CATEGORY_THEMES } from './themeColors'

export interface SvgSeatProps {
  seat: VenueSeat
  sectionName: string
  isSelected: boolean
  isHeld?: boolean
  isDimmed?: boolean
  isHovered?: boolean
  onClick: (seat: VenueSeat, sectionName: string) => void
  onMouseEnter: (seat: VenueSeat, sectionName: string, event: React.MouseEvent<SVGGElement>) => void
  onMouseLeave: () => void
  onFocus?: (seat: VenueSeat, sectionName: string, event: React.FocusEvent<SVGGElement>) => void
  onBlur?: () => void
}

export const SvgSeat = memo<SvgSeatProps>(
  ({
    seat,
    sectionName,
    isSelected,
    isHeld = false,
    isDimmed = false,
    isHovered = false,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onFocus,
    onBlur,
  }) => {
    // Treat aisle markers as non-rendered transparent spacers
    if (seat.isAisle) {
      return null
    }

    const isUnavailable = seat.status === 'reserved' || seat.status === 'blocked' || seat.isBlocked
    const isAccessible = seat.isAccessible || seat.status === 'accessible'
    const categoryTheme = CATEGORY_THEMES[seat.category] || CATEGORY_THEMES.premium

    // Determine visual colors based on state priority
    let fillColor = categoryTheme.fillColor
    let strokeColor = categoryTheme.borderColor
    let fillOpacity = 0.85
    let strokeWidth = 1.2

    if (isUnavailable) {
      fillColor = '#1F2430'
      strokeColor = '#333D52'
      fillOpacity = 0.45
      strokeWidth = 1
    } else if (isSelected) {
      fillColor = '#FBBF24' // Bright amber gold
      strokeColor = '#FFFFFF' // Crisp white highlight
      fillOpacity = 1.0
      strokeWidth = 2.0
    } else if (isHeld) {
      fillColor = '#FB923C' // Warm held orange
      strokeColor = '#FED7AA'
      fillOpacity = 0.95
      strokeWidth = 1.8
    } else if (isAccessible) {
      fillColor = '#06B6D4' // Vivid cyan
      strokeColor = '#A5F3FC'
      fillOpacity = 0.9
      strokeWidth = 1.5
    }

    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation()
      if (!isUnavailable && !isHeld) {
        onClick(seat, sectionName)
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        e.stopPropagation()
        if (!isUnavailable && !isHeld) {
          onClick(seat, sectionName)
        }
      }
    }

    const transform = `translate(${seat.x}, ${seat.y}) rotate(${seat.angle || 0})`

    // Generate descriptive aria-label
    const stateLabel = isUnavailable
      ? 'Unavailable'
      : isHeld
      ? 'Temporarily Held'
      : isSelected
      ? 'Selected'
      : isAccessible
      ? `Accessible, $${seat.basePrice}`
      : `${categoryTheme.name}, $${seat.basePrice}`

    return (
      <g
        transform={transform}
        className={`transition-all duration-150 select-none outline-none ${
          isUnavailable
            ? 'cursor-not-allowed opacity-40'
            : isHeld
            ? 'cursor-wait'
            : 'cursor-pointer hover:brightness-125'
        }`}
        style={{
          opacity: isDimmed ? 0.15 : isUnavailable ? 0.4 : 1,
        }}
        onClick={handleClick}
        onMouseEnter={(e) => onMouseEnter(seat, sectionName, e)}
        onMouseLeave={onMouseLeave}
        onFocus={(e) => onFocus?.(seat, sectionName, e)}
        onBlur={onBlur}
        tabIndex={isUnavailable ? -1 : 0}
        role="button"
        aria-label={`${sectionName}, Row ${seat.row}, Seat ${seat.number}. ${stateLabel}`}
        aria-pressed={isSelected}
        onKeyDown={handleKeyDown}
      >
        {/* Selected Glowing Aura Ring */}
        {isSelected && (
          <circle
            cx="0"
            cy="0"
            r="13"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeDasharray="4 3"
            className="animate-spin"
            style={{ animationDuration: '8s' }}
          />
        )}

        {/* Hover Highlight Ring */}
        {isHovered && !isSelected && !isUnavailable && (
          <circle
            cx="0"
            cy="0"
            r="12"
            fill={fillColor}
            fillOpacity="0.2"
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
        )}

        {/* Accessible Seat Outer Ring Indicator */}
        {isAccessible && !isSelected && (
          <circle
            cx="0"
            cy="0"
            r="11"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
        )}

        {/* Temporarily Held Dashed Ring */}
        {isHeld && !isSelected && (
          <circle
            cx="0"
            cy="0"
            r="11"
            fill="none"
            stroke="#FB923C"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        )}

        {/* Chair Backrest (Top cushion) */}
        <rect
          x="-6.5"
          y="-7.5"
          width="13"
          height="5.5"
          rx="2"
          fill={fillColor}
          fillOpacity={fillOpacity}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />

        {/* Chair Seat Base (Bottom cushion) */}
        <rect
          x="-5.5"
          y="-1.5"
          width="11"
          height="8.5"
          rx="2.5"
          fill={fillColor}
          fillOpacity={fillOpacity}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />

        {/* Left Armrest */}
        <rect
          x="-8"
          y="-2"
          width="2"
          height="6.5"
          rx="1"
          fill={isUnavailable ? '#2D3748' : strokeColor}
          opacity={0.85}
        />

        {/* Right Armrest */}
        <rect
          x="6"
          y="-2"
          width="2"
          height="6.5"
          rx="1"
          fill={isUnavailable ? '#2D3748' : strokeColor}
          opacity={0.85}
        />

        {/* Accessible Symbol Dot */}
        {isAccessible && !isSelected && (
          <circle cx="0" cy="2.5" r="1.6" fill="#FFFFFF" opacity="0.95" />
        )}

        {/* Held Indicator Dot */}
        {isHeld && !isSelected && (
          <circle cx="0" cy="2.5" r="1.8" fill="#FFFFFF" opacity="0.9" />
        )}

        {/* Selected Checkmark / Dot */}
        {isSelected && (
          <circle cx="0" cy="2.5" r="2.2" fill="#12141D" />
        )}

        {/* Seat Identifier displayed on hover or selection */}
        {(isHovered || isSelected) && (
          <g className="pointer-events-none select-none">
            {/* Dark background pill for readable text */}
            <rect
              x="-11"
              y="-19"
              width="22"
              height="10"
              rx="3"
              fill="#0F1117"
              stroke={isSelected ? '#FBBF24' : '#64748B'}
              strokeWidth="0.8"
            />
            <text
              x="0"
              y="-12"
              textAnchor="middle"
              className="text-[7.5px] font-mono font-bold fill-white"
            >
              {seat.row}{seat.number}
            </text>
          </g>
        )}
      </g>
    )
  },
  (prev, next) =>
    prev.seat.id === next.seat.id &&
    prev.isSelected === next.isSelected &&
    prev.isHeld === next.isHeld &&
    prev.isDimmed === next.isDimmed &&
    prev.isHovered === next.isHovered &&
    prev.sectionName === next.sectionName &&
    prev.seat.status === next.seat.status &&
    prev.seat.basePrice === next.seat.basePrice
)

SvgSeat.displayName = 'SvgSeat'
