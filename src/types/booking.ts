import { Seat } from './theatre'
import { Show, Showtime } from './show'

export interface CustomerDetails {
  fullName: string
  email: string
  phone: string
  specialRequests?: string
  agreedToTerms: boolean
}

export interface Booking {
  bookingId: string
  confirmationCode: string
  show: Show
  showtime: Showtime
  seats: Seat[]
  customer: CustomerDetails
  subtotal: number
  bookingFee: number
  facilityFee: number
  total: number
  status: 'confirmed' | 'pending' | 'cancelled'
  createdAt: string
  expiresAt?: string
}

export interface PriceBreakdown {
  subtotal: number
  bookingFee: number
  facilityFee: number
  total: number
  seatCount: number
}
