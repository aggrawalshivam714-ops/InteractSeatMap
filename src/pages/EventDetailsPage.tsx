import React, { useState, useMemo, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ChevronLeft,
  Star,
  Armchair,
  ArrowRight,
  MapPin,
  AlertCircle,
  Quote,
} from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { SHOWS_DATA } from '@/data/showsData'
import { Showtime } from '@/types/show'
import { useBookingStore } from '@/stores/useBookingStore'
import { Badge } from '@/components/common/Badge'
import { ShowtimePicker } from '@/components/details/ShowtimePicker'
import { SeatingTiersPreview } from '@/components/details/SeatingTiersPreview'
import { VenueInfoCard } from '@/components/details/VenueInfoCard'

export const EventDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const setSelectedShow = useBookingStore((state) => state.setSelectedShow)
  const setSelectedShowtime = useBookingStore((state) => state.setSelectedShowtime)
  const currentStoreShow = useBookingStore((state) => state.selectedShow)
  const currentStoreShowtime = useBookingStore((state) => state.selectedShowtime)

  // Resolve show based on URL param
  const show = useMemo(() => SHOWS_DATA.find((s) => s.id === id) || null, [id])

  // Initial showtime: match current store show if matching, or default to first showtime
  const [selectedShowtime, setLocalSelectedShowtime] = useState<Showtime | null>(() => {
    if (!show) return null
    if (currentStoreShow?.id === show.id && currentStoreShowtime) {
      return currentStoreShowtime
    }
    return show.showtimes[0] || null
  })

  const [validationError, setValidationError] = useState(false)
  const showtimeSectionRef = useRef<HTMLDivElement | null>(null)

  const handleSelectShowtime = (st: Showtime) => {
    setLocalSelectedShowtime(st)
    setValidationError(false)
  }

  const handleContinueToSeats = () => {
    if (!show) return

    if (!selectedShowtime) {
      setValidationError(true)
      showtimeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    // Pass selected event and showtime through Zustand state
    setSelectedShow(show)
    setSelectedShowtime(selectedShowtime)

    // Navigate to interactive seating page
    navigate('/seating')
  }

  // Error / Empty State (Show not found in repertoire)
  if (!show) {
    return (
      <PageContainer withStageGlow={false}>
        <div className="mx-auto max-w-lg text-center py-24 space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-900 border border-neutral-800 text-neutral-400">
            <AlertCircle className="w-8 h-8 text-amber-400" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            404 Production Error
          </span>
          <h2 className="font-serif-theatre text-3xl font-bold text-neutral-100">
            Production Not Found
          </h2>
          <p className="text-xs text-neutral-400 leading-relaxed max-w-sm mx-auto">
            The theatre production or event code "{id}" could not be located in the current season repertoire.
          </p>
          <div className="pt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Browse All Productions</span>
            </Link>
          </div>
        </div>
      </PageContainer>
    )
  }

  return (
    <PageContainer withStageGlow={false}>
      {/* Top Breadcrumb Navigation */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-400 hover:text-amber-300 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to All Productions</span>
        </Link>

        <div className="flex items-center gap-2 text-xs text-neutral-400">
          <span className="text-neutral-500">Repertoire</span>
          <span>/</span>
          <span className="text-neutral-300 font-medium">{show.category}</span>
          <span>/</span>
          <span className="text-amber-300 font-semibold">{show.title}</span>
        </div>
      </div>

      {/* Main Production Hero Showcase */}
      <section className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/60 backdrop-blur-xl shadow-2xl mb-10">
        {/* Backdrop Banner Image */}
        <div className="relative aspect-[21/9] max-h-[380px] w-full overflow-hidden bg-neutral-950">
          <img
            src={show.bannerImage}
            alt={show.title}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-neutral-950/20" />
        </div>

        {/* Floating Details Overlay */}
        <div className="relative -mt-28 sm:-mt-36 p-6 sm:p-10 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Event Poster Card */}
            <div className="lg:col-span-4 shrink-0">
              <div className="overflow-hidden rounded-2xl border-2 border-neutral-800/80 bg-neutral-950 shadow-2xl group">
                <img
                  src={show.posterImage}
                  alt={show.title}
                  className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Quick Metadata Box under poster */}
              <div className="mt-4 rounded-2xl border border-neutral-800 bg-neutral-950/70 p-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between text-neutral-300">
                  <span className="text-neutral-400">Duration:</span>
                  <span className="font-semibold">{show.duration}</span>
                </div>
                <div className="flex items-center justify-between text-neutral-300">
                  <span className="text-neutral-400">Intermission:</span>
                  <span>{show.intermission}</span>
                </div>
                <div className="flex items-center justify-between text-neutral-300">
                  <span className="text-neutral-400">Age Recommendation:</span>
                  <span>{show.ageRating}</span>
                </div>
                <div className="flex items-center justify-between text-neutral-300">
                  <span className="text-neutral-400">Direction:</span>
                  <span className="font-medium text-amber-200">{show.director}</span>
                </div>
              </div>
            </div>

            {/* Event Title, Narrative, and Quick Reservation Block */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge variant="gold" size="sm" dot>
                    {show.category}
                  </Badge>

                  {show.badge && (
                    <span className="rounded-md border border-amber-500/30 bg-neutral-950/80 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                      {show.badge}
                    </span>
                  )}

                  <div className="flex items-center gap-1 rounded-md bg-neutral-950/80 px-2.5 py-0.5 text-xs text-neutral-200 border border-neutral-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-neutral-100">{show.rating.toFixed(2)}</span>
                    <span className="text-neutral-400">({show.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h1 className="font-serif-theatre text-3xl sm:text-5xl font-bold text-neutral-100 tracking-tight leading-tight">
                  {show.title}
                </h1>
                <p className="text-sm sm:text-base text-neutral-300 font-medium">
                  {show.tagline}
                </p>

                <div className="flex items-center gap-2 text-xs text-neutral-400 pt-1">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{show.theatreName} — {show.venue}</span>
                </div>
              </div>

              {/* Extended Synopsis */}
              <div className="space-y-2 pt-2 border-t border-neutral-800">
                <h3 className="font-serif-theatre text-base font-bold text-neutral-200">
                  Synopsis
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {show.synopsis}
                </p>
              </div>

              {/* Lead Cast List */}
              {show.cast && show.cast.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-neutral-800">
                  <h3 className="font-serif-theatre text-base font-bold text-neutral-200">
                    Principal Cast
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {show.cast.map((performer, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-neutral-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        <span>{performer}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Critic Pull-Quotes */}
              {show.criticQuotes && show.criticQuotes.length > 0 && (
                <div className="space-y-3 pt-2 border-t border-neutral-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {show.criticQuotes.map((cq, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-3.5 space-y-1.5"
                      >
                        <Quote className="w-4 h-4 text-amber-400/80" />
                        <p className="text-xs italic text-neutral-300 leading-snug">
                          "{cq.quote}"
                        </p>
                        <div className="text-[11px] text-neutral-400 font-medium">
                          — {cq.author}, <span className="text-amber-200">{cq.publication}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Showtime Selection Section */}
      <section ref={showtimeSectionRef} className="rounded-3xl border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8 backdrop-blur-xl shadow-xl mb-10 space-y-8">
        <ShowtimePicker
          showtimes={show.showtimes}
          selectedShowtime={selectedShowtime}
          onSelectShowtime={handleSelectShowtime}
          hasError={validationError}
        />

        {/* Seating Categories & Tier Pricing Breakdown */}
        <div className="pt-6 border-t border-neutral-800/80">
          <SeatingTiersPreview />
        </div>

        {/* Action Bar / Continue to Seat Selection */}
        <div className="pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold block">
              Reservation Target
            </span>
            <div className="text-xs text-neutral-200 font-medium mt-0.5">
              {selectedShowtime ? (
                <span className="text-amber-300 font-semibold">
                  {selectedShowtime.formattedDateTime} ({selectedShowtime.hall})
                </span>
              ) : (
                <span className="text-neutral-500 italic">No showtime chosen</span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleContinueToSeats}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-amber-400 px-6 py-3.5 text-xs font-bold text-neutral-950 hover:bg-amber-300 transition-all cursor-pointer shadow-lg shadow-amber-500/20 active:scale-95"
          >
            <Armchair className="w-4 h-4 text-neutral-950" />
            <span>Continue to Seat Selection</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Theatre & Venue Information Card */}
      <section className="mb-14">
        <VenueInfoCard show={show} />
      </section>
    </PageContainer>
  )
}
