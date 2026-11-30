import React from 'react'
import { MapPin, Users, Volume2 } from 'lucide-react'

interface VenueInfo {
  id: string
  name: string
  location: string
  architecture: string
  acoustics: string
  capacity: string
  imageUrl: string
}

export const VenuesSection: React.FC = () => {
  const venues: VenueInfo[] = [
    {
      id: 'lumina-opera',
      name: 'Lumina Grand Opera House',
      location: 'Cultural Quarter, West End',
      architecture: 'Neo-Baroque Proscenium (1894)',
      acoustics: 'Gold Leaf Natural Reverberation',
      capacity: '1,450 Seats',
      imageUrl: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'royal-lyceum',
      name: 'The Royal Lyceum Theatre',
      location: 'King’s Gate Circus',
      architecture: 'Victorian Horseshoe Tiering',
      acoustics: 'Intimate Drama Acoustic Projection',
      capacity: '820 Seats',
      imageUrl: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'st-cecilia',
      name: 'St. Cecilia Symphony Hall',
      location: 'Palace Gardens Embankment',
      architecture: 'Modernist Acoustic Shoebox',
      acoustics: 'Calibrated Full Orchestral Resonance',
      capacity: '2,100 Seats',
      imageUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'apollo-playhouse',
      name: 'The Apollo Playhouse',
      location: 'Soho Theatre District',
      architecture: 'Art Deco Comedy & Farce Hall',
      acoustics: 'Direct Vocal Clarity',
      capacity: '650 Seats',
      imageUrl: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=80',
    },
  ]

  return (
    <section id="venues" className="py-14 border-b border-neutral-800/80">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
            Heritage & Acoustics
          </span>
          <h2 className="font-serif-theatre text-2xl sm:text-3xl font-bold text-neutral-100">
            Our Historic Auditoriums
          </h2>
          <p className="text-xs text-neutral-400">
            Every auditorium has been engineered to preserve acoustic purity and offer unobstructed sightlines from every tier.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((venue) => (
            <div
              key={venue.id}
              className="group overflow-hidden rounded-2xl border border-neutral-800/80 bg-neutral-900/40 hover:border-neutral-700 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
                <img
                  src={venue.imageUrl}
                  alt={venue.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                <div className="absolute bottom-2.5 left-3 flex items-center gap-1 text-[11px] text-neutral-300">
                  <MapPin className="w-3 h-3 text-amber-400" />
                  <span className="truncate">{venue.location}</span>
                </div>
              </div>

              <div className="p-4 space-y-2.5">
                <h3 className="font-serif-theatre text-base font-bold text-neutral-100 group-hover:text-amber-300 transition-colors">
                  {venue.name}
                </h3>
                <div className="space-y-1.5 text-[11px] text-neutral-400">
                  <div className="flex items-center gap-1.5">
                    <span className="text-neutral-500">Arch:</span>
                    <span className="text-neutral-300 truncate">{venue.architecture}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Volume2 className="w-3 h-3 text-amber-400 shrink-0" />
                    <span className="truncate">{venue.acoustics}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3 h-3 text-amber-400 shrink-0" />
                    <span>{venue.capacity}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
