// ─────────────────────────────────────────────────────────────────────────────
// SeatingMapLegend — Ticket Categories & Seat Status Legend
// Displays category color codes, live counts, price ranges, and status states.
// ─────────────────────────────────────────────────────────────────────────────

import { memo } from 'react'
import type { SeatCategory } from '@/types/venue'
import { CATEGORY_THEMES, STATUS_THEMES } from './themeColors'
import { formatCurrency } from '@/utilities/formatters'

export interface CategoryStat {
  category: SeatCategory
  name: string
  minPrice: number
  maxPrice: number
  totalSeats: number
  availableSeats: number
}

export interface SeatingMapLegendProps {
  categoryStats: Record<SeatCategory, CategoryStat>
  activeCategoryFilter: SeatCategory | 'all'
  onSelectCategoryFilter: (category: SeatCategory | 'all') => void
  totalAvailable: number
  selectedCount: number
}

export const SeatingMapLegend = memo<SeatingMapLegendProps>(
  ({
    categoryStats,
    activeCategoryFilter,
    onSelectCategoryFilter,
    totalAvailable,
    selectedCount,
  }) => {
    const categories: SeatCategory[] = ['premium', 'gold', 'silver', 'balcony']

    return (
      <div className="rounded-2xl border border-neutral-800/80 bg-neutral-900/80 p-4 shadow-xl backdrop-blur-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mr-1 select-none">
              Categories:
            </span>

            {/* All Categories Chip */}
            <button
              type="button"
              onClick={() => onSelectCategoryFilter('all')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeCategoryFilter === 'all'
                  ? 'bg-neutral-100 text-neutral-950 shadow-md ring-1 ring-white'
                  : 'bg-neutral-800/80 text-neutral-300 hover:bg-neutral-800 hover:text-white'
              }`}
            >
              <span>All Categories</span>
              <span className="text-[10px] opacity-75 font-mono">({totalAvailable})</span>
            </button>

            {/* Category Buttons */}
            {categories.map((catKey) => {
              const theme = CATEGORY_THEMES[catKey]
              const stat = categoryStats[catKey]
              const isSelected = activeCategoryFilter === catKey
              if (!stat || stat.totalSeats === 0) return null

              return (
                <button
                  key={catKey}
                  type="button"
                  onClick={() =>
                    onSelectCategoryFilter(isSelected ? 'all' : catKey)
                  }
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-amber-400 border-amber-400 font-bold shadow-lg scale-105'
                      : 'border-neutral-800 bg-neutral-850/70 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800'
                  }`}
                  style={{
                    backgroundColor: isSelected ? `${theme.fillColor}22` : undefined,
                    color: isSelected ? theme.fillColor : undefined,
                  }}
                >
                  {/* Category Color Dot */}
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                    style={{
                      backgroundColor: theme.fillColor,
                      boxShadow: `0 0 8px ${theme.fillColor}88`,
                    }}
                  />
                  <span>{theme.name}</span>
                  <span className="text-[10.5px] opacity-80 font-mono">
                    {formatCurrency(stat.minPrice)}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-mono">
                    ({stat.availableSeats})
                  </span>
                </button>
              )
            })}
          </div>

          {/* Seat Status Legend Indicators */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 border-t lg:border-t-0 lg:border-l border-neutral-800 lg:pl-5 pt-3 lg:pt-0 select-none">
            {/* Available */}
            <div className="flex items-center gap-1.5" title="Available for reservation">
              <span className="w-3 h-3 rounded-md border border-neutral-500 bg-neutral-600/80" />
              <span className="text-neutral-300">{STATUS_THEMES.available.label}</span>
            </div>

            {/* Selected */}
            <div className="flex items-center gap-1.5" title="Currently in your cart">
              <span className="w-3 h-3 rounded-md bg-amber-400 ring-2 ring-amber-400/40" />
              <span className="text-amber-300 font-semibold">
                {STATUS_THEMES.selected.label} {selectedCount > 0 && `(${selectedCount})`}
              </span>
            </div>

            {/* Temporarily Held */}
            <div className="flex items-center gap-1.5" title="Held in another reservation or active timer">
              <span className="w-3 h-3 rounded-md bg-orange-500 border border-orange-400 ring-2 ring-orange-500/30" />
              <span className="text-orange-300">{STATUS_THEMES.held.label}</span>
            </div>

            {/* Unavailable */}
            <div className="flex items-center gap-1.5" title="Already booked or blocked">
              <span className="w-3 h-3 rounded-md bg-neutral-800 border border-neutral-700" />
              <span>{STATUS_THEMES.unavailable.label}</span>
            </div>

            {/* Accessible */}
            <div className="flex items-center gap-1.5" title="Wheelchair accessible or companion space">
              <span className="w-3 h-3 rounded-full bg-cyan-400 ring-2 ring-cyan-400/30" />
              <span className="text-cyan-300">{STATUS_THEMES.accessible.label}</span>
            </div>
          </div>
        </div>
      </div>
    )
  }
)

SeatingMapLegend.displayName = 'SeatingMapLegend'
