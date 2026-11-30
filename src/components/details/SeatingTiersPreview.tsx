import React from 'react'
import { Check } from 'lucide-react'
import { PRICING_TIERS } from '@/data/pricingTiers'
import { SeatTier } from '@/types/theatre'
import { formatCurrency } from '@/utilities/formatters'

export const SeatingTiersPreview: React.FC = () => {
  const tiers: SeatTier[] = ['vip', 'premium', 'standard', 'restricted']

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-serif-theatre text-lg font-bold text-neutral-100">
          Available Seating Categories & Tier Pricing
        </h3>
        <p className="text-xs text-neutral-400 mt-0.5">
          Auditorium seating tiers engineered with pristine sightlines and acoustic calibration.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {tiers.map((tierKey) => {
          const tier = PRICING_TIERS[tierKey]
          return (
            <div
              key={tierKey}
              className="flex flex-col justify-between p-4 rounded-2xl border border-neutral-800/80 bg-neutral-900/50 space-y-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                      style={{ backgroundColor: tier.fillColor }}
                    />
                    <h4 className="font-semibold text-xs text-neutral-100">
                      {tier.name}
                    </h4>
                  </div>
                  <span className="font-serif-theatre text-sm font-bold text-amber-300">
                    {formatCurrency(tier.price)}
                  </span>
                </div>

                <p className="mt-2 text-[11px] text-neutral-400 leading-relaxed">
                  {tier.description}
                </p>
              </div>

              {/* Tier Perks */}
              <div className="pt-2 border-t border-neutral-800/80 space-y-1">
                {tier.perks.slice(0, 2).map((perk, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-[10px] text-neutral-300">
                    <Check className="w-3 h-3 text-amber-400 shrink-0" />
                    <span className="truncate">{perk}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
