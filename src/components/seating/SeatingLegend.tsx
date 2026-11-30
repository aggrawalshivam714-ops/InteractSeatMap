import React from 'react'
import { PRICING_TIERS } from '@/data/pricingTiers'
import { SeatTier } from '@/types/theatre'
import { useUIStore } from '@/stores/useUIStore'
import { useSeating } from '@/hooks/useSeating'
import { formatCurrency } from '@/utilities/formatters'

export const SeatingLegend: React.FC = () => {
  const tierFilter = useUIStore((state) => state.tierFilter)
  const setTierFilter = useUIStore((state) => state.setTierFilter)
  const { stats } = useSeating()

  const tiers: SeatTier[] = ['vip', 'premium', 'standard', 'restricted']

  return (
    <div className="rounded-2xl border border-neutral-800/80 bg-neutral-900/70 p-4 shadow-xl backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Tier filter buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mr-1">
            Tiers:
          </span>

          <button
            type="button"
            onClick={() => setTierFilter('all')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              tierFilter === 'all'
                ? 'bg-neutral-100 text-neutral-950 font-bold shadow'
                : 'bg-neutral-800/70 text-neutral-300 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            All Tiers ({stats.available})
          </button>

          {tiers.map((t) => {
            const tier = PRICING_TIERS[t]
            const isSelected = tierFilter === t
            const availableCount = stats.availableByTier[t]

            return (
              <button
                key={t}
                type="button"
                onClick={() => setTierFilter(isSelected ? 'all' : t)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                  isSelected
                    ? `${tier.badgeColor} ring-1 ring-amber-400 font-bold shadow-md`
                    : 'border-neutral-800 bg-neutral-850/60 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-800'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                  style={{ backgroundColor: tier.fillColor }}
                />
                <span>{tier.name}</span>
                <span className="text-[10px] opacity-80">{formatCurrency(tier.price)}</span>
                <span className="text-[10px] text-neutral-400">({availableCount})</span>
              </button>
            )
          })}
        </div>

        {/* Seat Status indicators */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 border-t sm:border-t-0 sm:border-l border-neutral-800 sm:pl-4 pt-3 sm:pt-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 ring-2 ring-amber-400/30" />
            <span className="text-neutral-200">Selected</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-neutral-700 border border-neutral-600" />
            <span>Reserved</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            <span>Accessible</span>
          </div>
        </div>
      </div>
    </div>
  )
}
