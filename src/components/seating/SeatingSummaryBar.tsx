import React from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Trash2, Clock } from 'lucide-react'
import { useSeating } from '@/hooks/useSeating'
import { useBookingStore } from '@/stores/useBookingStore'
import { useCountdownTimer } from '@/hooks/useCountdownTimer'
import { formatCurrency } from '@/utilities/formatters'
import { Button } from '@/components/common/Button'

export const SeatingSummaryBar: React.FC = () => {
  const { selectedSeats, priceBreakdown, clearSelectedSeats, toggleSeat } = useSeating()
  const holdExpiresAt = useBookingStore((state) => state.holdExpiresAt)

  const { formattedTime, isWarning } = useCountdownTimer(
    holdExpiresAt,
    () => clearSelectedSeats()
  )

  const hasSelectedSeats = selectedSeats.length > 0

  return (
    <AnimatePresence>
      {hasSelectedSeats && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="fixed bottom-6 left-0 right-0 z-40 px-4 pointer-events-none"
        >
          <div className="mx-auto max-w-4xl pointer-events-auto rounded-2xl border border-amber-500/30 bg-neutral-950/90 p-4 shadow-2xl shadow-neutral-950/80 backdrop-blur-2xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Left: Selected seat badges & hold timer */}
              <div className="flex flex-wrap items-center gap-2 max-w-lg">
                <div className="flex items-center gap-2 mr-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-neutral-950 text-xs font-bold">
                    {selectedSeats.length}
                  </span>
                  <span className="text-xs font-semibold text-neutral-300">
                    Seats Chosen:
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 max-h-16 overflow-y-auto">
                  {selectedSeats.map((seat) => (
                    <button
                      key={seat.id}
                      type="button"
                      onClick={() => toggleSeat(seat.id)}
                      className="group flex items-center gap-1 rounded-lg bg-neutral-900 border border-amber-500/30 px-2 py-1 text-xs font-medium text-amber-200 hover:border-rose-500/50 hover:bg-rose-950/30 hover:text-rose-300 transition-colors"
                      title="Click to remove seat"
                    >
                      <span>
                        {seat.row}
                        {seat.number}
                      </span>
                      <span className="text-[10px] text-neutral-400 group-hover:text-rose-400">×</span>
                    </button>
                  ))}
                </div>

                {holdExpiresAt && (
                  <div
                    className={`flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-md text-[11px] font-mono border ${
                      isWarning
                        ? 'border-rose-500/40 bg-rose-950/30 text-rose-300 animate-pulse'
                        : 'border-amber-500/30 bg-amber-950/20 text-amber-300'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>Hold: {formattedTime}</span>
                  </div>
                )}
              </div>

              {/* Right: Pricing & Proceed Button */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <button
                  type="button"
                  onClick={clearSelectedSeats}
                  className="p-2 text-neutral-400 hover:text-rose-400 hover:bg-neutral-900 rounded-lg transition-colors"
                  title="Clear all selected seats"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-neutral-400">
                    Total Estimated
                  </div>
                  <div className="text-lg font-bold text-amber-300 font-serif-theatre">
                    {formatCurrency(priceBreakdown.total)}
                  </div>
                </div>

                <Link to="/checkout">
                  <Button
                    size="md"
                    variant="primary"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Checkout
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
