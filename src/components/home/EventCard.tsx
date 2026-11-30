import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Star, Clock, Armchair, ArrowRight } from 'lucide-react'
import { Show } from '@/types/show'
import { useBookingStore } from '@/stores/useBookingStore'
import { formatCurrency } from '@/utilities/formatters'
import { Badge } from '@/components/common/Badge'

interface EventCardProps {
  show: Show
  index?: number
}

export const EventCard: React.FC<EventCardProps> = ({ show, index = 0 }) => {
  const navigate = useNavigate()
  const setSelectedShow = useBookingStore((state) => state.setSelectedShow)

  const handleNavigateToDetails = () => {
    setSelectedShow(show, true)
    navigate(`/events/${show.id}`)
  }

  // Get next upcoming showtime
  const nextShowtime = show.showtimes[0]

  // Category badge color mapping
  const categoryVariant: Record<string, 'gold' | 'purple' | 'emerald' | 'blue' | 'slate' | 'rose'> = {
    Musical: 'purple',
    Drama: 'gold',
    Comedy: 'emerald',
    Concert: 'blue',
    Ballet: 'rose',
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={handleNavigateToDetails}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800/80 bg-neutral-900/60 hover:border-neutral-700 hover:bg-neutral-900/90 hover:shadow-2xl hover:shadow-neutral-950/80 transition-all duration-300 cursor-pointer"
    >
      <div>
        {/* Poster Image Container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
          <img
            src={show.bannerImage}
            alt={show.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Clean Subtle Image Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />

          {/* Top Floating Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <Badge
              variant={categoryVariant[show.category] || 'slate'}
              size="sm"
              dot
            >
              {show.category}
            </Badge>

            {show.badge && (
              <span className="rounded-md border border-amber-500/30 bg-neutral-950/85 px-2 py-0.5 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                {show.badge}
              </span>
            )}
          </div>

          {/* Star Rating & Reviews floating bottom-left */}
          <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 rounded-md bg-neutral-950/85 px-2 py-1 text-xs text-neutral-200 border border-neutral-800 backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-neutral-100">{show.rating.toFixed(2)}</span>
            <span className="text-[11px] text-neutral-400">({show.reviewsCount})</span>
          </div>

          {/* Duration tag floating bottom-right */}
          <div className="absolute bottom-2.5 right-3 flex items-center gap-1 text-[11px] text-neutral-300 bg-neutral-950/85 px-2 py-1 rounded-md border border-neutral-800 backdrop-blur-md">
            <Clock className="w-3 h-3 text-neutral-400" />
            <span>{show.duration}</span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-5 space-y-3">
          <div>
            <h3 className="font-serif-theatre text-xl font-bold text-neutral-100 group-hover:text-amber-300 transition-colors line-clamp-1">
              {show.title}
            </h3>
            <p className="mt-1 text-xs text-neutral-400 line-clamp-1">
              {show.tagline}
            </p>
          </div>

          {/* Theatre Name and Location */}
          <div className="flex items-start gap-1.5 text-xs text-neutral-300 pt-1">
            <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
            <span className="truncate">{show.theatreName}</span>
          </div>

          {/* Next Available Event Date and Time */}
          {nextShowtime && (
            <div className="flex items-center gap-1.5 text-xs text-neutral-300">
              <Calendar className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{nextShowtime.formattedDateTime}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer: Starting Price + View Seats Button */}
      <div className="p-5 pt-0">
        <div className="flex items-center justify-between border-t border-neutral-800/80 pt-4 mt-2">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-neutral-400 font-medium">
              From
            </span>
            <div className="font-serif-theatre text-lg font-bold text-amber-300">
              {formatCurrency(show.pricingFrom)}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleNavigateToDetails()
            }}
            className="group/btn inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-neutral-800/80 px-4 py-2 text-xs font-semibold text-neutral-100 hover:border-amber-400 hover:bg-amber-500 hover:text-neutral-950 transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
          >
            <Armchair className="w-3.5 h-3.5 text-amber-400 group-hover/btn:text-neutral-950 transition-colors" />
            <span>View Seats</span>
            <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover/btn:text-neutral-950 group-hover/btn:translate-x-0.5 transition-all" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
