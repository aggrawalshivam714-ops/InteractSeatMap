import React, { useEffect, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, HelpCircle, MapPin, Building2 } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { TheatreSeatingMap } from '@/components/seating/TheatreSeatingMap'
import { SeatingSummaryBar } from '@/components/seating/SeatingSummaryBar'
import { ShowtimeSelector } from '@/components/booking/ShowtimeSelector'
import { useBookingStore } from '@/stores/useBookingStore'
import { useUIStore } from '@/stores/useUIStore'
import { Modal } from '@/components/common/Modal'
import { Badge } from '@/components/common/Badge'
import { ALL_VENUES, getVenueForShow } from '@/data/venues'
import type { VenueLayout } from '@/types/venue'

export const SeatingPage: React.FC = () => {
  const selectedShow = useBookingStore((state) => state.selectedShow)
  const selectedShowtime = useBookingStore((state) => state.selectedShowtime)
  const setSelectedShowtime = useBookingStore((state) => state.setSelectedShowtime)
  const activeModal = useUIStore((state) => state.activeModal)
  const setActiveModal = useUIStore((state) => state.setActiveModal)

  // Allow switching or previewing any of the bundled venues
  const [selectedVenueId, setSelectedVenueId] = useState<string | null>(null)

  const activeVenue: VenueLayout = useMemo(() => {
    if (selectedVenueId) {
      const found = ALL_VENUES.find((v) => v.id === selectedVenueId)
      if (found) return found
    }
    return getVenueForShow(selectedShow)
  }, [selectedVenueId, selectedShow])

  useEffect(() => {
    if (!selectedShowtime && selectedShow.showtimes.length > 0) {
      setSelectedShowtime(selectedShow.showtimes[0])
    }
  }, [selectedShowtime, selectedShow, setSelectedShowtime])

  return (
    <PageContainer>
      {/* Top Breadcrumb & Return to Shows */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <Link
          to={`/events/${selectedShow.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-400 hover:text-amber-300 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Event Details ({selectedShow.title})</span>
        </Link>

        <button
          type="button"
          onClick={() => setActiveModal('seat-guide')}
          className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer"
        >
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <span>Seating Guide & Accessibility</span>
        </button>
      </div>

      {/* Production Title & Showtime Selector Banner */}
      <div className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8 backdrop-blur-xl mb-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="gold" size="sm">
                Live Reservation
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs text-neutral-400 font-medium">
                <Building2 className="w-3.5 h-3.5 text-amber-400/80" />
                {activeVenue.venueName} • {activeVenue.hallName}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
                <MapPin className="w-3 h-3" />
                {activeVenue.city}, {activeVenue.country}
              </span>
            </div>

            <h1 className="font-serif-theatre text-2xl sm:text-3xl font-bold text-neutral-100">
              {selectedShow.title}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              {selectedShow.tagline} • Directed by {selectedShow.director}
            </p>
          </div>

          {/* Showtime Selection Pills */}
          <div>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold block mb-2">
              Choose Performance Date & Time:
            </span>
            <ShowtimeSelector showtimes={selectedShow.showtimes} />
          </div>
        </div>

        {/* Venue Switcher Tabs (to easily preview and explore the 3 bundled theatre layouts) */}
        <div className="mt-6 pt-5 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-neutral-400">
              Auditorium Layout:
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {ALL_VENUES.map((v) => {
                const isActive = activeVenue.id === v.id
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVenueId(v.id)}
                    className={`px-3 py-1.5 rounded-xl font-medium text-xs transition-all cursor-pointer ${
                      isActive
                        ? 'bg-amber-400 text-neutral-950 font-bold shadow-md'
                        : 'bg-neutral-800/60 text-neutral-300 hover:bg-neutral-800 hover:text-white'
                    }`}
                  >
                    {v.venueName}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="text-[11px] text-neutral-400 font-mono">
            {activeVenue.architectureStyle} • {activeVenue.stage.stageType.toUpperCase()} STAGE • {activeVenue.totalCapacity} SEATS
          </div>
        </div>
      </div>

      {/* Interactive SVG Theatre Seating Map */}
      <section className="relative mb-12">
        <TheatreSeatingMap venue={activeVenue} showLegend={true} />
      </section>

      {/* Sticky Bottom Booking Bar */}
      <SeatingSummaryBar />

      {/* Help / Seating Guide Modal */}
      <Modal
        isOpen={activeModal === 'seat-guide'}
        onClose={() => setActiveModal(null)}
        title="Auditorium Seating Guide"
        description="Understanding sightlines, acoustics, and accessibility at Lumina Grand"
      >
        <div className="space-y-4 text-xs text-neutral-300">
          <div>
            <h4 className="font-semibold text-amber-300 mb-1">How do I choose seats?</h4>
            <p className="leading-relaxed">
              Click any available seat icon on the plan to toggle your selection. You can select up to 8 tickets
              per transaction. Once selected, your seats are placed on a 10-minute hold.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-amber-300 mb-1">Tier Breakdown</h4>
            <ul className="list-disc list-inside space-y-1 text-neutral-400">
              <li><strong className="text-amber-300">Royal VIP:</strong> Rows A & B, plus Royal Box suites with complimentary champagne.</li>
              <li><strong className="text-purple-300">Premium Stalls:</strong> Rows C, D, E with direct acoustic projection.</li>
              <li><strong className="text-emerald-300">Standard Circle:</strong> Rows F, G and Dress Circle panoramic views.</li>
              <li><strong className="text-sky-300">Upper Balcony:</strong> Rows M & N elevated bird's-eye staging view.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-cyan-300 mb-1">Wheelchair & Accessible Seating</h4>
            <p className="leading-relaxed">
              Accessible seats in Row F feature level step-free entry, extra legroom, and companion seat pairing.
            </p>
          </div>
        </div>
      </Modal>
    </PageContainer>
  )
}
