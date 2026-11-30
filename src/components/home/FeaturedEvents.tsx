import React from 'react'
import { Show } from '@/types/show'
import { EventCard } from './EventCard'
import { Badge } from '@/components/common/Badge'

interface FeaturedEventsProps {
  featuredShows: Show[]
}

export const FeaturedEvents: React.FC<FeaturedEventsProps> = ({ featuredShows }) => {
  if (featuredShows.length === 0) return null

  return (
    <section className="py-12 border-b border-neutral-800/80">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="gold" size="sm">
                Curator's Spotlight
              </Badge>
              <span className="text-xs text-neutral-400 font-medium">
                Critically Acclaimed Productions
              </span>
            </div>
            <h2 className="font-serif-theatre text-2xl sm:text-3xl font-bold text-neutral-100">
              Featured Stage Premieres
            </h2>
          </div>

          <p className="text-xs text-neutral-400 max-w-sm">
            Hand-picked theatrical masterpieces receiving the highest accolades across the international arts community.
          </p>
        </div>

        {/* Featured Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredShows.map((show, idx) => (
            <EventCard key={show.id} show={show} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
