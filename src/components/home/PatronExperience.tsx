import React from 'react'
import { Crown, GlassWater, Accessibility, ShieldCheck } from 'lucide-react'

export const PatronExperience: React.FC = () => {
  const experiences = [
    {
      icon: Crown,
      title: 'Royal Private Boxes',
      description: 'Exclusive elevated private loges with personal attendant service and private coat check.',
    },
    {
      icon: GlassWater,
      title: 'Interval Champagne Reception',
      description: 'Pre-order chilled champagne and artisanal confectionery waiting at your reserved interval table.',
    },
    {
      icon: Accessibility,
      title: 'Universal Step-Free Access',
      description: 'Dedicated accessible stalls seating, companion discounts, and state-of-the-art infrared hearing loops.',
    },
    {
      icon: ShieldCheck,
      title: 'Guaranteed Official Ticketing',
      description: 'Every ticket is barcode-verified direct from the venue box office with no hidden scalper fees.',
    },
  ]

  return (
    <section className="py-14 border-b border-neutral-800/80">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
            Patron Concierge
          </span>
          <h2 className="font-serif-theatre text-2xl sm:text-3xl font-bold text-neutral-100">
            The Lumina Theatre Experience
          </h2>
          <p className="text-xs text-neutral-400">
            Every booking is backed by white-glove hospitality from box office to curtain call.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, idx) => {
            const Icon = exp.icon
            return (
              <div
                key={idx}
                className="rounded-2xl border border-neutral-800/80 bg-neutral-900/40 p-6 space-y-3 hover:border-neutral-700 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif-theatre text-base font-bold text-neutral-200">
                  {exp.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
