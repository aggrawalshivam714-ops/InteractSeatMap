import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, ShieldCheck, Armchair, Ticket } from 'lucide-react'
import { Show } from '@/types/show'
import { formatCurrency } from '@/utilities/formatters'
import { Badge } from '@/components/common/Badge'

interface HeroSectionProps {
  featuredShow: Show
  onSelectShow: (show: Show) => void
  onExploreClick: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredShow,
  onSelectShow,
  onExploreClick,
}) => {
  return (
    <section className="relative pt-6 pb-14 border-b border-neutral-800/80">
      {/* Refined subtle ambiance background - clean and not excessive */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-amber-500/[0.04] rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Top Announcement Pill */}
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-neutral-900/80 px-4 py-1.5 text-xs text-amber-300/90 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              2026 / 2027 International Theatre Season
            </span>
          </motion.div>
        </div>

        {/* Main Headline & Lead Text */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-serif-theatre text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 leading-[1.12]"
          >
            Where Masterpiece Drama <br />
            <span className="text-amber-300">Meets Architectural Splendor</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed"
          >
            Discover London & Broadway’s most celebrated theatrical plays, grand musicals, and classical ballets.
            Select your exact seats on our high-precision interactive auditorium floor plans.
          </motion.p>
        </div>

        {/* Marquee Featured Production Showcase Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
          className="mt-10 overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/60 backdrop-blur-xl shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-5">
              <div className="flex items-center gap-3">
                <Badge variant="gold" size="sm" dot>
                  Marquee Premiere
                </Badge>
                <span className="text-xs text-neutral-400 font-medium">
                  {featuredShow.theatreName}
                </span>
              </div>

              <div>
                <h2 className="font-serif-theatre text-2xl sm:text-4xl font-bold text-neutral-100">
                  {featuredShow.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-neutral-300 font-medium">
                  {featuredShow.tagline}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed line-clamp-3">
                {featuredShow.synopsis}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-neutral-400 border-t border-neutral-800/80">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-neutral-500">
                    Next Performance
                  </span>
                  <span className="font-semibold text-neutral-200">
                    {featuredShow.showtimes[0]?.formattedDateTime}
                  </span>
                </div>

                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-neutral-500">
                    Starting At
                  </span>
                  <span className="font-serif-theatre text-base font-bold text-amber-300">
                    {formatCurrency(featuredShow.pricingFrom)}
                  </span>
                </div>

                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-neutral-500">
                    Runtime
                  </span>
                  <span className="text-neutral-200">{featuredShow.duration}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectShow(featuredShow)}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-all cursor-pointer active:scale-95 shadow-md shadow-amber-500/15"
                >
                  <Armchair className="w-4 h-4 text-neutral-950" />
                  <span>Select Seats</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onExploreClick}
                  className="inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-800/60 px-5 py-2.5 text-xs font-semibold text-neutral-200 hover:bg-neutral-800 hover:text-white transition-all cursor-pointer active:scale-95"
                >
                  <Ticket className="w-4 h-4 text-neutral-400" />
                  <span>Browse All Shows</span>
                </button>
              </div>
            </div>

            {/* Right Banner Image */}
            <div className="lg:col-span-5 relative h-64 sm:h-80 lg:h-full min-h-[340px] overflow-hidden bg-neutral-950">
              <img
                src={featuredShow.bannerImage}
                alt={featuredShow.title}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-neutral-950 via-neutral-950/20 to-transparent" />
            </div>
          </div>
        </motion.div>

        {/* Trust Badges Strip */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 text-xs text-neutral-400">
          <div className="flex items-center gap-2.5 p-3 rounded-xl border border-neutral-800/80 bg-neutral-900/40">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-medium text-neutral-300">100% Official Tickets</span>
          </div>

          <div className="flex items-center gap-2.5 p-3 rounded-xl border border-neutral-800/80 bg-neutral-900/40">
            <Armchair className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-medium text-neutral-300">Interactive SVG Map</span>
          </div>

          <div className="flex items-center gap-2.5 p-3 rounded-xl border border-neutral-800/80 bg-neutral-900/40">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-medium text-neutral-300">Prime Acoustic Sightlines</span>
          </div>

          <div className="flex items-center gap-2.5 p-3 rounded-xl border border-neutral-800/80 bg-neutral-900/40">
            <Ticket className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-medium text-neutral-300">Instant Mobile Entry</span>
          </div>
        </div>
      </div>
    </section>
  )
}
