import { useMemo } from 'react'
import { useBookingStore } from '@/stores/useBookingStore'
import { useUIStore } from '@/stores/useUIStore'
import { Seat, SeatTier } from '@/types/theatre'

export function useSeating() {
  const seats = useBookingStore((state) => state.seats)
  const selectedSeatIds = useBookingStore((state) => state.selectedSeatIds)
  const toggleSeat = useBookingStore((state) => state.toggleSeat)
  const clearSelectedSeats = useBookingStore((state) => state.clearSelectedSeats)
  const getSelectedSeats = useBookingStore((state) => state.getSelectedSeats)
  const getPriceBreakdown = useBookingStore((state) => state.getPriceBreakdown)

  const tierFilter = useUIStore((state) => state.tierFilter)
  const setTierFilter = useUIStore((state) => state.setTierFilter)
  const hoveredSeat = useUIStore((state) => state.hoveredSeat)
  const setHoveredSeat = useUIStore((state) => state.setHoveredSeat)

  // Filtered seats based on user active tier chip
  const filteredSeats = useMemo(() => {
    if (tierFilter === 'all') return seats
    return seats.map((seat) => ({
      ...seat,
      isDimmed: seat.tier !== tierFilter && seat.status !== 'selected',
    }))
  }, [seats, tierFilter])

  // Aggregate statistics
  const stats = useMemo(() => {
    const total = seats.length
    const reserved = seats.filter((s) => s.status === 'reserved' || s.status === 'held').length
    const available = total - reserved
    const selectedCount = selectedSeatIds.length

    const availableByTier: Record<SeatTier, number> = {
      vip: 0,
      premium: 0,
      standard: 0,
      restricted: 0,
    }

    seats.forEach((s) => {
      if (s.status === 'available' || s.status === 'accessible') {
        availableByTier[s.tier]++
      }
    })

    return {
      total,
      reserved,
      available,
      selectedCount,
      availableByTier,
    }
  }, [seats, selectedSeatIds])

  return {
    seats,
    filteredSeats,
    selectedSeatIds,
    selectedSeats: getSelectedSeats(),
    priceBreakdown: getPriceBreakdown(),
    stats,
    tierFilter,
    hoveredSeat,
    toggleSeat,
    clearSelectedSeats,
    setTierFilter,
    setHoveredSeat,
    isSelected: (seatId: string) => selectedSeatIds.includes(seatId),
    getSeatById: (seatId: string): Seat | undefined => seats.find((s) => s.id === seatId),
  }
}
