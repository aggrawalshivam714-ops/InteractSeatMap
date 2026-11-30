import React from 'react'
import { Calendar } from 'lucide-react'
import { Showtime } from '@/types/show'
import { useBookingStore } from '@/stores/useBookingStore'

interface ShowtimeSelectorProps {
  showtimes: Showtime[]
}

export const ShowtimeSelector: React.FC<ShowtimeSelectorProps> = ({ showtimes }) => {
  const selectedShowtime = useBookingStore((state) => state.selectedShowtime)
  const setSelectedShowtime = useBookingStore((state) => state.setSelectedShowtime)

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {showtimes.map((st) => {
        const isSelected = selectedShowtime?.id === st.id
        return (
          <button
            key={st.id}
            type="button"
            onClick={() => setSelectedShowtime(st)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
              isSelected
                ? 'border-amber-400 bg-amber-500/15 text-amber-200 ring-1 ring-amber-400/50 shadow-md shadow-amber-500/10'
                : 'border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-850 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>{st.formattedDateTime}</span>
            <span className="text-[10px] text-neutral-300">({st.availableSeats} left)</span>
          </button>
        )
      })}
    </div>
  )
}
