import React, { memo } from 'react'
import { Seat } from '@/types/theatre'
import { PRICING_TIERS } from '@/data/pricingTiers'

interface SeatNodeProps {
  seat: Seat
  isSelected: boolean
  isDimmed?: boolean
  onClick: (seatId: string) => void
  onMouseEnter: (seat: Seat) => void
  onMouseLeave: () => void
}

export const SeatNode: React.FC<SeatNodeProps> = memo(
  ({ seat, isSelected, isDimmed = false, onClick, onMouseEnter, onMouseLeave }) => {
    const isReserved = seat.status === 'reserved' || seat.status === 'held'
    const tierConfig = PRICING_TIERS[seat.tier]

    // Visual styles based on seat state
    let fillColor = tierConfig.fillColor
    let strokeColor = tierConfig.borderColor
    let fillOpacity = 0.75
    let strokeWidth = 1.2

    if (isReserved) {
      fillColor = '#1F2430'
      strokeColor = '#32394B'
      fillOpacity = 0.5
      strokeWidth = 1
    } else if (isSelected) {
      fillColor = '#FBBF24'
      strokeColor = '#FFFBEB'
      fillOpacity = 1
      strokeWidth = 2
    } else if (seat.isAccessible) {
      fillColor = '#06B6D4'
      strokeColor = '#67E8F9'
      fillOpacity = 0.85
    }

    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation()
      if (!isReserved) {
        onClick(seat.id)
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        if (!isReserved) onClick(seat.id)
      }
    }

    const transform = `translate(${seat.x}, ${seat.y}) rotate(${seat.angle || 0})`

    return (
      <g
        transform={transform}
        className={`transition-all duration-150 select-none ${
          isReserved ? 'cursor-not-allowed' : 'cursor-pointer hover:brightness-125'
        }`}
        style={{
          opacity: isDimmed ? 0.15 : 1,
        }}
        onClick={handleClick}
        onMouseEnter={() => onMouseEnter(seat)}
        onMouseLeave={onMouseLeave}
        tabIndex={isReserved ? -1 : 0}
        role="button"
        aria-label={`${seat.sectionName}, Row ${seat.row}, Seat ${seat.number}. ${
          isReserved ? 'Reserved' : `${tierConfig.name}, $${seat.price}`
        }`}
        onKeyDown={handleKeyDown}
      >
        {/* Selection Aura Glow Ring */}
        {isSelected && (
          <circle
            cx="0"
            cy="0"
            r="12"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            className="animate-spin"
            style={{ animationDuration: '6s' }}
          />
        )}

        {/* Outer accessible indicator ring */}
        {seat.isAccessible && !isSelected && (
          <circle
            cx="0"
            cy="0"
            r="10.5"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="0.8"
            strokeDasharray="2 2"
          />
        )}

        {/* Chair Backrest */}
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

        {/* Chair Cushion Base */}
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
          fill={isReserved ? '#262D3D' : strokeColor}
          opacity={0.8}
        />

        {/* Right Armrest */}
        <rect
          x="6"
          y="-2"
          width="2"
          height="6.5"
          rx="1"
          fill={isReserved ? '#262D3D' : strokeColor}
          opacity={0.8}
        />

        {/* Wheelchair dot indicator if accessible */}
        {seat.isAccessible && !isSelected && (
          <circle cx="0" cy="2" r="1.5" fill="#FFFFFF" opacity="0.9" />
        )}

        {/* Selected Checkmark / Dot */}
        {isSelected && (
          <circle cx="0" cy="2" r="1.8" fill="#12141D" />
        )}
      </g>
    )
  }
)

SeatNode.displayName = 'SeatNode'
