import React from 'react'
import { MapPin, Clock, Phone, ShieldCheck, Check } from 'lucide-react'
import { Show } from '@/types/show'

interface VenueInfoCardProps {
  show: Show
}

export const VenueInfoCard: React.FC<VenueInfoCardProps> = ({ show }) => {
  return (
    <div className="rounded-3xl border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8 backdrop-blur-xl shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-800/80">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
            Theatre & Stage Venue
          </span>
          <h3 className="font-serif-theatre text-xl sm:text-2xl font-bold text-neutral-100 mt-1">
            {show.theatreName}
          </h3>
          <p className="text-xs text-neutral-400 mt-0.5">
            {show.venue}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-950/60 px-3.5 py-2 text-xs text-neutral-300">
          <Clock className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Doors open 60 mins before curtain</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        {/* Address & Directions */}
        <div className="space-y-3">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-neutral-200 block mb-0.5">Physical Address</span>
              <p className="text-neutral-400 leading-relaxed">
                {show.venueAddress || '420 Lumina Boulevard, Cultural Quarter, West End, London WC2'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <span className="font-semibold text-neutral-200 block">Box Office Concierge</span>
              <span className="text-neutral-400">+1 (800) 586-4621 • 10am - 8pm daily</span>
            </div>
          </div>
        </div>

        {/* Venue Amenities */}
        <div className="space-y-2.5">
          <span className="font-semibold text-neutral-200 block">Auditorium Services & Amenities</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(show.amenities || [
              'Champagne Lounge Bar',
              'Infrared Hearing Loops',
              'Wheelchair Accessible Lifts',
              'Cloakroom Attendant',
            ]).map((amenity, idx) => (
              <div key={idx} className="flex items-center gap-2 text-neutral-300">
                <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="text-[11px] truncate">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Notice */}
      <div className="flex items-center gap-2 rounded-xl bg-amber-500/5 border border-amber-500/20 p-3 text-[11px] text-amber-200/90">
        <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
        <span>Official box office allocation. Instant mobile entry ticket issued upon reservation.</span>
      </div>
    </div>
  )
}
