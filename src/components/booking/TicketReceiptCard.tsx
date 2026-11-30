import React from 'react'
import { Printer, Sparkles, MapPin, Calendar, Armchair } from 'lucide-react'
import { Booking } from '@/types/booking'
import { formatCurrency } from '@/utilities/formatters'
import { Button } from '@/components/common/Button'

interface TicketReceiptCardProps {
  booking: Booking
}

export const TicketReceiptCard: React.FC<TicketReceiptCardProps> = ({ booking }) => {
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl border border-amber-500/30 bg-neutral-900/90 shadow-2xl backdrop-blur-xl">
      {/* Top Banner / Show Header */}
      <div className="relative bg-gradient-to-r from-amber-600/30 via-neutral-900 to-amber-900/20 p-6 border-b border-amber-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-400">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest font-semibold">
              Official Theatre Admission Pass
            </span>
          </div>
          <span className="font-mono text-xs font-bold text-amber-300 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30">
            {booking.confirmationCode}
          </span>
        </div>

        <h3 className="mt-4 font-serif-theatre text-2xl font-bold text-neutral-100">
          {booking.show.title}
        </h3>
        <p className="text-xs text-neutral-400 mt-0.5">{booking.show.tagline}</p>
      </div>

      {/* Ticket Details Body */}
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <span className="text-neutral-300 block mb-1 uppercase tracking-wider text-[10px]">Date & Time</span>
            <div className="flex items-center gap-1.5 font-semibold text-neutral-200">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>{booking.showtime.formattedDateTime}</span>
            </div>
          </div>

          <div>
            <span className="text-neutral-300 block mb-1 uppercase tracking-wider text-[10px]">Auditorium</span>
            <div className="flex items-center gap-1.5 font-semibold text-neutral-200">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{booking.showtime.hall}</span>
            </div>
          </div>

          <div>
            <span className="text-neutral-300 block mb-1 uppercase tracking-wider text-[10px]">Patron</span>
            <div className="font-semibold text-neutral-200 truncate">
              {booking.customer.fullName || 'Guest Patron'}
            </div>
          </div>
        </div>

        {/* Selected Seats Badges */}
        <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-4">
          <span className="text-[10px] uppercase tracking-wider text-neutral-300 block mb-2 font-semibold">
            Allocated Seating ({booking.seats.length} Tickets)
          </span>
          <div className="flex flex-wrap gap-2">
            {booking.seats.map((seat) => (
              <div
                key={seat.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-xs font-semibold text-amber-200"
              >
                <Armchair className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {seat.sectionName} — Row {seat.row}, Seat {seat.number}
                </span>
                <span className="text-neutral-300 font-normal">
                  ({formatCurrency(seat.price)})
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Summary */}
        <div className="flex items-center justify-between border-t border-neutral-800 pt-4 text-xs">
          <div className="text-neutral-400">
            Booking ID: <span className="font-mono text-neutral-300">{booking.bookingId}</span>
          </div>
          <div className="text-right">
            <span className="text-neutral-400 mr-2">Total Paid:</span>
            <span className="font-serif-theatre text-xl font-bold text-amber-300">
              {formatCurrency(booking.total)}
            </span>
          </div>
        </div>

        {/* Ticket Barcode / Stub Section */}
        <div className="relative border-t-2 border-dashed border-neutral-800 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Barcode Mock */}
            <div className="space-y-1">
              <div className="flex gap-1 h-9 items-center opacity-80">
                {[3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8, 4, 6].map((w, i) => (
                  <div
                    key={i}
                    className="bg-neutral-300 h-full"
                    style={{ width: `${w * 2}px` }}
                  />
                ))}
              </div>
              <div className="font-mono text-[10px] text-neutral-500 tracking-widest text-center">
                *{booking.confirmationCode}*
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<Printer className="w-4 h-4" />}
              onClick={handlePrint}
            >
              Print / Save Ticket
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
