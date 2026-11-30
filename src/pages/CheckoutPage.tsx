import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, ShieldCheck, Clock, Armchair, CheckCircle2, AlertCircle } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { useBookingStore } from '@/stores/useBookingStore'
import { useCountdownTimer } from '@/hooks/useCountdownTimer'
import { formatCurrency } from '@/utilities/formatters'
import { Button } from '@/components/common/Button'
import { Badge } from '@/components/common/Badge'

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate()

  const selectedShow = useBookingStore((state) => state.selectedShow)
  const selectedShowtime = useBookingStore((state) => state.selectedShowtime)
  const customerDetails = useBookingStore((state) => state.customerDetails)
  const setCustomerDetails = useBookingStore((state) => state.setCustomerDetails)
  const holdExpiresAt = useBookingStore((state) => state.holdExpiresAt)
  const clearSelectedSeats = useBookingStore((state) => state.clearSelectedSeats)
  const getSelectedSeats = useBookingStore((state) => state.getSelectedSeats)
  const getPriceBreakdown = useBookingStore((state) => state.getPriceBreakdown)
  const confirmBooking = useBookingStore((state) => state.confirmBooking)

  const selectedSeats = getSelectedSeats()
  const breakdown = getPriceBreakdown()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  const { formattedTime, isWarning } = useCountdownTimer(
    holdExpiresAt,
    () => {
      clearSelectedSeats()
      navigate('/seating')
    }
  )

  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!customerDetails.fullName.trim()) {
      errors.fullName = 'Please enter your full name.'
    }
    if (!customerDetails.email.trim() || !customerDetails.email.includes('@')) {
      errors.email = 'Please provide a valid email for e-ticket delivery.'
    }
    if (!customerDetails.phone.trim()) {
      errors.phone = 'Please provide a contact phone number.'
    }
    if (!customerDetails.agreedToTerms) {
      errors.terms = 'Please accept the terms of admission.'
    }
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setTimeout(() => {
      const booking = confirmBooking()
      setIsSubmitting(false)
      if (booking) {
        navigate('/confirmation')
      }
    }, 600)
  }

  // If no seats selected, show empty state
  if (selectedSeats.length === 0) {
    return (
      <PageContainer>
        <div className="mx-auto max-w-xl text-center py-20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-6">
            <Armchair className="w-8 h-8" />
          </div>
          <h2 className="font-serif-theatre text-3xl font-bold text-neutral-100">
            No Seats Selected Yet
          </h2>
          <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
            Please visit the interactive seating plan to choose your desired seats in the auditorium before proceeding to checkout.
          </p>
          <div className="mt-8">
            <Link to="/seating">
              <Button size="md" variant="primary">
                Open Seating Plan
              </Button>
            </Link>
          </div>
        </div>
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      {/* Return to Seating Plan link */}
      <div className="mb-6">
        <Link
          to="/seating"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-400 hover:text-amber-300 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Modify Seat Selection</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Attendee & Payment Information Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
              <div>
                <h1 className="font-serif-theatre text-2xl font-bold text-neutral-100">
                  Patron Details
                </h1>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Your tickets and admission QR code will be delivered to this email.
                </p>
              </div>

              {holdExpiresAt && (
                <div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-medium ${
                    isWarning
                      ? 'border-rose-500/40 bg-rose-950/30 text-rose-300 animate-pulse'
                      : 'border-amber-500/30 bg-amber-950/20 text-amber-300'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Held: {formattedTime}</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Full Name (as on Photo ID) *
                </label>
                <input
                  type="text"
                  value={customerDetails.fullName}
                  onChange={(e) => setCustomerDetails({ fullName: e.target.value })}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-950/70 px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
                />
                {formErrors.fullName && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {formErrors.fullName}
                  </p>
                )}
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={customerDetails.email}
                    onChange={(e) => setCustomerDetails({ email: e.target.value })}
                    placeholder="eleanor@example.com"
                    className="w-full rounded-xl border border-neutral-800 bg-neutral-950/70 px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
                  />
                  {formErrors.email && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Mobile Phone *
                  </label>
                  <input
                    type="tel"
                    value={customerDetails.phone}
                    onChange={(e) => setCustomerDetails({ phone: e.target.value })}
                    placeholder="+1 (555) 019-2834"
                    className="w-full rounded-xl border border-neutral-800 bg-neutral-950/70 px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
                  />
                  {formErrors.phone && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Special Accessibility or Dietary Requests (Optional)
                </label>
                <textarea
                  rows={2}
                  value={customerDetails.specialRequests}
                  onChange={(e) => setCustomerDetails({ specialRequests: e.target.value })}
                  placeholder="Wheelchair assistance, hearing loop receiver required, champagne preferences..."
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-950/70 px-4 py-2.5 text-sm text-neutral-100 placeholder-neutral-600 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
                />
              </div>

              {/* Terms checkbox */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customerDetails.agreedToTerms}
                    onChange={(e) => setCustomerDetails({ agreedToTerms: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-neutral-700 bg-neutral-950 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-xs text-neutral-400 leading-normal">
                    I agree to the Lumina Grand Theatre Terms of Admission, Dress Code guidelines, and Box Office exchange policies.
                  </span>
                </label>
                {formErrors.terms && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {formErrors.terms}
                  </p>
                )}
              </div>

              {/* Submit Action Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  size="lg"
                  variant="primary"
                  className="w-full"
                  isLoading={isSubmitting}
                  leftIcon={<CheckCircle2 className="w-5 h-5" />}
                >
                  Confirm Reservation & Issue Tickets ({formatCurrency(breakdown.total)})
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Order Summary & Selected Tickets Breakdown */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8 backdrop-blur-xl shadow-xl">
            <h2 className="font-serif-theatre text-xl font-bold text-neutral-100 pb-4 border-b border-neutral-800">
              Booking Summary
            </h2>

            {/* Show details card */}
            <div className="mt-4 flex gap-4 items-center">
              <img
                src={selectedShow.bannerImage}
                alt={selectedShow.title}
                className="w-20 h-20 rounded-xl object-cover border border-neutral-800"
              />
              <div className="text-xs space-y-1">
                <Badge variant="gold" size="sm">
                  {selectedShow.genre}
                </Badge>
                <h3 className="font-serif-theatre text-base font-bold text-neutral-100">
                  {selectedShow.title}
                </h3>
                <p className="text-neutral-400">{selectedShowtime?.formattedDateTime}</p>
                <p className="text-neutral-400">{selectedShowtime?.hall}</p>
              </div>
            </div>

            {/* Selected Seats Itemized */}
            <div className="mt-6 space-y-2.5">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold block">
                Selected Seats ({selectedSeats.length})
              </span>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {selectedSeats.map((seat) => (
                  <div
                    key={seat.id}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-800 bg-neutral-950/50 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-neutral-200">
                        {seat.sectionName}
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        Row {seat.row}, Seat {seat.number} • {seat.tier.toUpperCase()}
                      </div>
                    </div>
                    <span className="font-semibold text-amber-300">
                      {formatCurrency(seat.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Calculations Breakdown */}
            <div className="mt-6 pt-4 border-t border-neutral-800 space-y-2 text-xs">
              <div className="flex justify-between text-neutral-400">
                <span>Subtotal ({selectedSeats.length} Tickets)</span>
                <span className="text-neutral-200">{formatCurrency(breakdown.subtotal)}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Box Office Booking Fee ($4.50 / seat)</span>
                <span className="text-neutral-200">{formatCurrency(breakdown.bookingFee)}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Historic Facility Preservation Fee</span>
                <span className="text-neutral-200">{formatCurrency(breakdown.facilityFee)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-neutral-800 text-sm font-bold">
                <span className="text-neutral-100">Total</span>
                <span className="text-amber-300 font-serif-theatre text-lg">
                  {formatCurrency(breakdown.total)}
                </span>
              </div>
            </div>

            {/* Guarantee note */}
            <div className="mt-6 flex items-center gap-2 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-[11px] text-amber-200/80">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Official reservation backed by the Lumina Box Office guarantee.</span>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}
