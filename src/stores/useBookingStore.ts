import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Seat, SeatStatus, Show, Showtime, CustomerDetails, Booking, PriceBreakdown } from '@/types'
import { SHOWS_DATA } from '@/data/showsData'
import { venueLayoutToLegacySeats } from '@/data/venueAdapter'
import { getVenueForShow } from '@/data/venues'
import { generateReferenceCode } from '@/utilities/formatters'

const BOOKING_FEE_PER_SEAT = 4.5
const FACILITY_FEE = 3.0

interface BookingState {
  selectedShow: Show
  selectedShowtime: Showtime | null
  seats: Seat[]
  selectedSeatIds: string[]
  holdExpiresAt: number | null
  customerDetails: CustomerDetails
  lastConfirmedBooking: Booking | null

  // Actions
  setSelectedShow: (show: Show, autoSelectShowtime?: boolean) => void
  setSelectedShowtime: (showtime: Showtime | null) => void
  toggleSeat: (seatId: string) => void
  deselectSeat: (seatId: string) => void
  clearSelectedSeats: () => void
  setCustomerDetails: (details: Partial<CustomerDetails>) => void
  startHoldTimer: () => void
  resetHoldTimer: () => void
  confirmBooking: () => Booking | null
  resetBooking: () => void

  // Selectors / Getters
  getSelectedSeats: () => Seat[]
  getPriceBreakdown: () => PriceBreakdown
}

const defaultCustomerDetails: CustomerDetails = {
  fullName: '',
  email: '',
  phone: '',
  specialRequests: '',
  agreedToTerms: false,
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      selectedShow: SHOWS_DATA[0],
      selectedShowtime: SHOWS_DATA[0].showtimes[0],
      seats: venueLayoutToLegacySeats(getVenueForShow(SHOWS_DATA[0])),
      selectedSeatIds: [],
      holdExpiresAt: null,
      customerDetails: defaultCustomerDetails,
      lastConfirmedBooking: null,

      setSelectedShow: (show: Show, autoSelectShowtime = false) => {
        const currentShowtime = get().selectedShowtime
        const matchingShowtime =
          currentShowtime && show.showtimes.some((st) => st.id === currentShowtime.id)
            ? currentShowtime
            : autoSelectShowtime
            ? show.showtimes[0] || null
            : null

        set({
          selectedShow: show,
          selectedShowtime: matchingShowtime,
          seats: venueLayoutToLegacySeats(getVenueForShow(show)),
          selectedSeatIds: [],
          holdExpiresAt: null,
        })
      },

      setSelectedShowtime: (showtime: Showtime | null) => {
        set({
          selectedShowtime: showtime,
          selectedSeatIds: [],
          holdExpiresAt: null,
        })
      },

      toggleSeat: (seatId: string) => {
        let { seats } = get()
        const { selectedSeatIds } = get()
        let targetSeat = seats.find((s) => s.id === seatId)

        if (!targetSeat) {
          const venueSeats = venueLayoutToLegacySeats(getVenueForShow(get().selectedShow))
          targetSeat = venueSeats.find((s) => s.id === seatId)
          if (!targetSeat) return
          seats = venueSeats
        }

        if (targetSeat.status === 'reserved' || targetSeat.status === 'held') return

        const isCurrentlySelected = selectedSeatIds.includes(seatId)

        if (isCurrentlySelected) {
          // Deselect
          const nextSelected = selectedSeatIds.filter((id) => id !== seatId)
          const nextSeats = seats.map((s) =>
            s.id === seatId
              ? { ...s, status: (s.isAccessible ? 'accessible' : 'available') as SeatStatus }
              : s
          )
          set({
            selectedSeatIds: nextSelected,
            seats: nextSeats,
            holdExpiresAt: nextSelected.length === 0 ? null : get().holdExpiresAt,
          })
        } else {
          // Select (limit to max 8 tickets per booking)
          if (selectedSeatIds.length >= 8) {
            alert('A maximum of 8 tickets can be booked per transaction.')
            return
          }

          const nextSelected = [...selectedSeatIds, seatId]
          const nextSeats = seats.map((s) =>
            s.id === seatId ? { ...s, status: 'selected' as const } : s
          )

          // 10-minute seat hold timestamp
          const holdExpiresAt = get().holdExpiresAt || Date.now() + 10 * 60 * 1000

          set({
            selectedSeatIds: nextSelected,
            seats: nextSeats,
            holdExpiresAt,
          })
        }
      },

      deselectSeat: (seatId: string) => {
        const { seats, selectedSeatIds } = get()
        const nextSelected = selectedSeatIds.filter((id) => id !== seatId)
        const nextSeats = seats.map((s) =>
          s.id === seatId
            ? { ...s, status: (s.isAccessible ? 'accessible' : 'available') as SeatStatus }
            : s
        )
        set({
          selectedSeatIds: nextSelected,
          seats: nextSeats,
          holdExpiresAt: nextSelected.length === 0 ? null : get().holdExpiresAt,
        })
      },

      clearSelectedSeats: () => {
        const { seats } = get()
        const nextSeats = seats.map((s) =>
          s.status === 'selected'
            ? { ...s, status: (s.isAccessible ? 'accessible' : 'available') as SeatStatus }
            : s
        )
        set({
          selectedSeatIds: [],
          seats: nextSeats,
          holdExpiresAt: null,
        })
      },

      setCustomerDetails: (details: Partial<CustomerDetails>) => {
        set((state) => ({
          customerDetails: { ...state.customerDetails, ...details },
        }))
      },

      startHoldTimer: () => {
        set({ holdExpiresAt: Date.now() + 10 * 60 * 1000 })
      },

      resetHoldTimer: () => {
        set({ holdExpiresAt: null })
      },

      confirmBooking: () => {
        const state = get()
        const selectedSeats = state.getSelectedSeats()
        if (selectedSeats.length === 0 || !state.selectedShowtime) return null

        const breakdown = state.getPriceBreakdown()
        const confirmationCode = generateReferenceCode()
        const bookingId = `BK-${Date.now().toString(36).toUpperCase()}`

        // Update selected seats to 'reserved'
        const updatedSeats = state.seats.map((s) =>
          state.selectedSeatIds.includes(s.id) ? { ...s, status: 'reserved' as const } : s
        )

        const booking: Booking = {
          bookingId,
          confirmationCode,
          show: state.selectedShow,
          showtime: state.selectedShowtime,
          seats: selectedSeats,
          customer: state.customerDetails,
          subtotal: breakdown.subtotal,
          bookingFee: breakdown.bookingFee,
          facilityFee: breakdown.facilityFee,
          total: breakdown.total,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
        }

        set({
          seats: updatedSeats,
          selectedSeatIds: [],
          holdExpiresAt: null,
          lastConfirmedBooking: booking,
        })

        return booking
      },

      resetBooking: () => {
        set({
          selectedSeatIds: [],
          holdExpiresAt: null,
          customerDetails: defaultCustomerDetails,
        })
      },

      getSelectedSeats: () => {
        const { seats, selectedSeatIds } = get()
        return seats.filter((s) => selectedSeatIds.includes(s.id))
      },

      getPriceBreakdown: (): PriceBreakdown => {
        const selectedSeats = get().getSelectedSeats()
        const subtotal = selectedSeats.reduce((sum, s) => sum + s.price, 0)
        const seatCount = selectedSeats.length
        const bookingFee = seatCount > 0 ? seatCount * BOOKING_FEE_PER_SEAT : 0
        const facilityFee = seatCount > 0 ? FACILITY_FEE : 0
        const total = subtotal + bookingFee + facilityFee

        return {
          subtotal,
          bookingFee,
          facilityFee,
          total,
          seatCount,
        }
      },
    }),
    {
      name: 'lumina-theatre-booking-storage',
      partialize: (state) => ({
        selectedSeatIds: state.selectedSeatIds,
        customerDetails: state.customerDetails,
        lastConfirmedBooking: state.lastConfirmedBooking,
      }),
    }
  )
)
