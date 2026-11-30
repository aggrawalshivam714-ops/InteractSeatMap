import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, MapPin, Clock, ArrowRight, Compass } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { useBookingStore } from '@/stores/useBookingStore'
import { TicketReceiptCard } from '@/components/booking/TicketReceiptCard'
import { Button } from '@/components/common/Button'

export const ConfirmationPage: React.FC = () => {
  const lastConfirmedBooking = useBookingStore((state) => state.lastConfirmedBooking)

  if (!lastConfirmedBooking) {
    return (
      <PageContainer>
        <div className="mx-auto max-w-lg text-center py-20">
          <h2 className="font-serif-theatre text-2xl font-bold text-neutral-100">
            No Recent Booking Found
          </h2>
          <p className="mt-2 text-xs text-neutral-400">
            It looks like no ticket transaction has been processed in this session.
          </p>
          <div className="mt-6">
            <Link to="/">
              <Button size="md" variant="primary">
                Explore Current Productions
              </Button>
            </Link>
          </div>
        </div>
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      {/* Success Hero Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 pt-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-neutral-950 shadow-xl shadow-amber-500/20 mb-4">
          <CheckCircle className="w-8 h-8" />
        </div>

        <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
          Reservation Confirmed
        </span>
        <h1 className="mt-1 font-serif-theatre text-3xl sm:text-4xl font-bold text-neutral-100">
          We Look Forward to Welcoming You
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          A confirmation receipt and digital ticket barcode have been dispatched to{' '}
          <span className="text-neutral-200 font-medium">
            {lastConfirmedBooking.customer.email || 'your email'}
          </span>
          .
        </p>
      </div>

      {/* Ticket Receipt Card */}
      <section className="mb-12">
        <TicketReceiptCard booking={lastConfirmedBooking} />
      </section>

      {/* Arrival Guidelines */}
      <section className="mx-auto max-w-2xl rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 backdrop-blur-md mb-12">
        <h3 className="font-serif-theatre text-lg font-bold text-neutral-200 mb-4 flex items-center gap-2">
          <Compass className="w-4 h-4 text-amber-400" />
          <span>Essential Patron Guidelines</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-neutral-400">
          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-neutral-200 block mb-0.5">Curtain Time</strong>
              <span>Doors open 60 minutes before performance. Latecomers seated only at suitable pauses.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-neutral-200 block mb-0.5">Auditorium Entrance</strong>
              <span>Present this digital pass or your confirmation code at Door A (Grand Foyer).</span>
            </div>
          </div>
        </div>
      </section>

      {/* Return Actions */}
      <div className="text-center pb-8">
        <Link to="/">
          <Button
            size="md"
            variant="secondary"
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Explore More Productions
          </Button>
        </Link>
      </div>
    </PageContainer>
  )
}
