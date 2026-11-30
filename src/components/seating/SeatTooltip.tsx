// ─────────────────────────────────────────────────────────────────────────────
// SeatTooltip — Floating Interactive Seat Details Card
// Shows seat ID, section, row, category, price, status, sightlines & perks.
// ─────────────────────────────────────────────────────────────────────────────

import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Clock, AlertCircle, Sparkles, Accessibility } from 'lucide-react'
import type { VenueSeat } from '@/types/venue'
import { CATEGORY_THEMES, STATUS_THEMES } from './themeColors'
import { formatCurrency } from '@/utilities/formatters'

export interface SeatTooltipProps {
  seat: VenueSeat | null
  sectionName: string | null
  position: { x: number; y: number } | null
  containerWidth: number
  containerHeight?: number
  isSelected?: boolean
  isHeld?: boolean
}

export const SeatTooltip = memo<SeatTooltipProps>(
  ({ seat, sectionName, position, containerWidth, isSelected, isHeld }) => {
    if (!seat || !position) return null

    const categoryTheme = CATEGORY_THEMES[seat.category] || CATEGORY_THEMES.premium
    const isUnavailable = seat.status === 'reserved' || seat.status === 'blocked' || seat.isBlocked
    const isAccessible = seat.isAccessible || seat.status === 'accessible'

    // Status label and badge
    let statusConfig = STATUS_THEMES.available
    let StatusIcon = Sparkles

    if (isSelected) {
      statusConfig = STATUS_THEMES.selected
      StatusIcon = CheckCircle2
    } else if (isHeld) {
      statusConfig = STATUS_THEMES.held
      StatusIcon = Clock
    } else if (isUnavailable) {
      statusConfig = STATUS_THEMES.unavailable
      StatusIcon = AlertCircle
    } else if (isAccessible) {
      statusConfig = STATUS_THEMES.accessible
      StatusIcon = Accessibility
    }

    // Smart positioning clamped within parent container boundaries
    const tooltipWidth = 240
    const clampedX = Math.max(
      tooltipWidth / 2 + 12,
      Math.min(containerWidth - tooltipWidth / 2 - 12, position.x)
    )

    // Position above the seat if space permits, otherwise below
    const showBelow = position.y < 130
    const clampedY = showBelow ? position.y + 25 : position.y - 15

    return (
      <AnimatePresence>
        <motion.div
          key={seat.id}
          initial={{ opacity: 0, scale: 0.92, y: showBelow ? -6 : 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: showBelow ? -6 : 6 }}
          transition={{ duration: 0.14, ease: 'easeOut' }}
          className="absolute pointer-events-none z-40 rounded-2xl border border-neutral-700/80 bg-neutral-950/95 p-3.5 shadow-2xl backdrop-blur-xl min-w-56 text-xs text-neutral-100"
          style={{
            left: `${clampedX}px`,
            top: `${clampedY}px`,
            transform: showBelow ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
          }}
          role="tooltip"
          aria-hidden={false}
        >
          {/* Header Row: Seat ID & Price */}
          <div className="flex items-center justify-between gap-3 border-b border-neutral-800/80 pb-2 mb-2">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] text-neutral-400 bg-neutral-900 px-1.5 py-0.5 rounded border border-neutral-800">
                {seat.id}
              </span>
              <span className="font-bold text-sm text-neutral-100 tracking-tight">
                Row {seat.row} • #{seat.number}
              </span>
            </div>

            <span className="font-bold text-sm text-amber-300 font-mono">
              {formatCurrency(seat.basePrice)}
            </span>
          </div>

          {/* Section & Elevation */}
          <div className="text-[11px] text-neutral-300 font-medium mb-1.5 flex items-center justify-between">
            <span>{sectionName || 'Main Auditorium'}</span>
            <span
              className="text-[10px] font-semibold px-1.5 py-0.5 rounded uppercase tracking-wider"
              style={{
                backgroundColor: `${categoryTheme.fillColor}22`,
                color: categoryTheme.fillColor,
                border: `1px solid ${categoryTheme.fillColor}44`,
              }}
            >
              {categoryTheme.name}
            </span>
          </div>

          {/* View Description / Sightlines */}
          {seat.viewDescription && (
            <p className="text-[10.5px] text-neutral-400 leading-tight mb-2 italic">
              "{seat.viewDescription}"
            </p>
          )}

          {/* Accessibility & Notes Badges */}
          {isAccessible && (
            <div className="flex items-center gap-1 text-[10px] text-cyan-300 bg-cyan-950/50 border border-cyan-800/60 rounded px-1.5 py-0.5 mb-2">
              <Accessibility className="w-3 h-3 shrink-0" />
              <span>Dedicated Wheelchair Space / Step-Free Access</span>
            </div>
          )}

          {seat.notes && (
            <p className="text-[10px] text-amber-300/80 mb-2">
              ★ {seat.notes}
            </p>
          )}

          {/* Status Badge */}
          <div className="flex items-center justify-between pt-1 border-t border-neutral-850">
            <span className="text-[10px] text-neutral-400">Current Status:</span>
            <span
              className={`inline-flex items-center gap-1 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${statusConfig.badgeClass}`}
            >
              <StatusIcon className="w-2.5 h-2.5" />
              <span>{statusConfig.label}</span>
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    )
  }
)

SeatTooltip.displayName = 'SeatTooltip'
