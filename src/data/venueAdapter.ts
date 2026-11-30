// ─────────────────────────────────────────────────────────────────────────────
// Venue Adapter
// Bridges the new VenueLayout / VenueSeat types to the legacy Seat type
// used by useBookingStore and the existing TheatreMap SVG component.
// ─────────────────────────────────────────────────────────────────────────────

import type { Seat, SeatTier, SeatStatus } from '../types/theatre'
import type { VenueSeat, VenueSection, VenueLayout, SeatCategory } from '../types/venue'
import { venueLayoutToSeats } from './venueGenerator'
import { getVenueById } from './venues'

// ─────────────────────────────────────────────────────────────────────────────
// Category → Tier mapping
// ─────────────────────────────────────────────────────────────────────────────

const CATEGORY_TO_TIER: Record<SeatCategory, SeatTier> = {
  premium: 'vip',
  gold: 'premium',
  silver: 'standard',
  balcony: 'restricted',
}

// ─────────────────────────────────────────────────────────────────────────────
// Status mapping
// ─────────────────────────────────────────────────────────────────────────────

function mapStatus(seat: VenueSeat): SeatStatus {
  if (seat.isAccessible) return 'accessible'
  switch (seat.status) {
    case 'available':
      return 'available'
    case 'reserved':
      return 'reserved'
    case 'accessible':
      return 'accessible'
    case 'blocked':
    default:
      return 'reserved' // treat blocked seats as taken
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Single seat adapter
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Convert a VenueSeat (from the dataset) to the legacy Seat interface
 * expected by useBookingStore and TheatreMap.
 */
export function venueLayoutSeatToLegacySeat(
  venueSeat: VenueSeat,
  section: VenueSection,
): Seat {
  return {
    id: venueSeat.id,
    sectionId: section.id,
    sectionName: section.name,
    row: venueSeat.row,
    number: venueSeat.number,
    tier: CATEGORY_TO_TIER[venueSeat.category],
    status: mapStatus(venueSeat),
    price: venueSeat.basePrice,
    x: venueSeat.x,
    y: venueSeat.y,
    angle: venueSeat.angle,
    isAccessible: venueSeat.isAccessible,
    viewDescription: venueSeat.viewDescription,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Full layout adapter
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Convert an entire VenueLayout to a flat array of legacy Seat objects.
 * Aisle markers (isAisle) and hard-blocked seats are excluded.
 */
export function venueLayoutToLegacySeats(layout: VenueLayout): Seat[] {
  const seats: Seat[] = []

  for (const section of layout.sections) {
    for (const row of section.rows) {
      for (const venueSeat of row.seats) {
        // Skip aisle markers and permanently blocked seats
        if (venueSeat.isAisle || venueSeat.isBlocked) continue
        seats.push(venueLayoutSeatToLegacySeat(venueSeat, section))
      }
    }
  }

  return seats
}

/**
 * Convenience: produce legacy seats directly from a venue ID using
 * the ALL_VENUES registry (lazy import to avoid circular deps).
 */
export function legacySeatsForVenueId(venueId: string): Seat[] {
  const venue = getVenueById(venueId)
  if (!venue) throw new Error(`No venue found with id "${venueId}"`)
  return venueLayoutToLegacySeats(venue)
}

// ─────────────────────────────────────────────────────────────────────────────
// Raw VenueSeat extraction (no conversion)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extract all bookable VenueSeats from a layout (no conversion to legacy type).
 * Useful for components that have been updated to consume VenueSeat directly.
 */
export function extractBookableVenueSeats(layout: VenueLayout): VenueSeat[] {
  return venueLayoutToSeats(layout).filter((s) => !s.isAisle && !s.isBlocked)
}
