import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Check, AlertCircle } from 'lucide-react'
import { Showtime } from '@/types/show'

interface ShowtimePickerProps {
  showtimes: Showtime[]
  selectedShowtime: Showtime | null
  onSelectShowtime: (showtime: Showtime) => void
  hasError?: boolean
}

export const ShowtimePicker: React.FC<ShowtimePickerProps> = ({
  showtimes,
  selectedShowtime,
  onSelectShowtime,
  hasError = false,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-serif-theatre text-lg font-bold text-neutral-100">
            Select Performance Date & Showtime
          </h3>
          <p className="text-xs text-neutral-400 mt-0.5">
            Choose an available date to view auditorium seating tiers.
          </p>
        </div>

        {selectedShowtime && (
          <span className="text-xs text-amber-300 font-semibold bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg">
            1 Showtime Selected
          </span>
        )}
      </div>

      {hasError && !selectedShowtime && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-300"
        >
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>Please select a showtime date below to continue to seat selection.</span>
        </motion.div>
      )}

      {/* Showtimes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {showtimes.map((st) => {
          const isSelected = selectedShowtime?.id === st.id
          const isLowAvailability = st.availableSeats < 50

          return (
            <motion.button
              key={st.id}
              type="button"
              onClick={() => onSelectShowtime(st)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`relative flex flex-col justify-between p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer select-none ${
                isSelected
                  ? 'border-amber-400 bg-neutral-900 ring-2 ring-amber-400/30 shadow-lg shadow-amber-500/15'
                  : 'border-neutral-800 bg-neutral-900/60 hover:border-neutral-700 hover:bg-neutral-850/80'
              }`}
            >
              {/* Active Selection Checkmark Badge */}
              {isSelected && (
                <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-neutral-950 shadow">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              )}

              {/* Date & Performance Type */}
              <div>
                <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold mb-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{st.date}</span>
                </div>

                <div className="text-sm font-bold text-neutral-100 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{st.time}</span>
                  {st.type && (
                    <span className="text-[10px] font-normal uppercase tracking-wider text-neutral-400 px-1.5 py-0.5 rounded bg-neutral-800">
                      {st.type}
                    </span>
                  )}
                </div>

                <div className="text-[11px] text-neutral-400 mt-1 truncate">
                  {st.hall}
                </div>
              </div>

              {/* Available Seats Indicator */}
              <div className="mt-4 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs">
                <span className="text-[11px] text-neutral-500">Available:</span>
                <span
                  className={`font-mono text-xs font-semibold ${
                    isLowAvailability
                      ? 'text-rose-400'
                      : 'text-emerald-400'
                  }`}
                >
                  {st.availableSeats} seats
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
