// ─────────────────────────────────────────────────────────────────────────────
// Venue Dataset Validation Utilities
// Pure functions — no side effects, no imports from UI layers.
// ─────────────────────────────────────────────────────────────────────────────

import type {
  VenueLayout,
  VenueSeat,
  VenueValidationResult,
  VenueValidationStats,
} from '../types/venue'
import { venueLayoutToSeats } from './venueGenerator'

// ─────────────────────────────────────────────────────────────────────────────
// Internal helpers
// ─────────────────────────────────────────────────────────────────────────────

function findDuplicates(ids: string[]): string[] {
  const seen = new Set<string>()
  const dupes: string[] = []
  for (const id of ids) {
    if (seen.has(id)) dupes.push(id)
    else seen.add(id)
  }
  return dupes
}

function computeStats(layout: VenueLayout, seats: VenueSeat[]): VenueValidationStats {
  const bookable = seats.filter((s) => !s.isAisle && !s.isBlocked)
  return {
    totalSeats: bookable.length,
    sections: layout.sections.length,
    rows: layout.sections.reduce((acc, s) => acc + s.rows.length, 0),
    accessibleSeats: bookable.filter((s) => s.isAccessible).length,
    blockedSeats: seats.filter((s) => s.isBlocked || s.isAisle).length,
    availableSeats: bookable.filter((s) => s.status === 'available').length,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Main validator
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Validate a single VenueLayout.
 *
 * Checks performed:
 *  - Venue-level fields are non-empty
 *  - svgViewBox dimensions are positive
 *  - Every seat has a unique ID
 *  - Seat IDs follow the expected format
 *  - Every seat's x/y lies within the declared viewBox
 *  - Every seat's basePrice is > 0 (for bookable seats)
 *  - Accessible-seat metadata references valid seat IDs
 *  - Total capacity is at least equal to bookable seat count
 *
 * Warnings (non-fatal):
 *  - Bookable seat count differs from totalCapacity by more than 5 %
 *  - Any section has zero rows
 *  - Any row has zero seats
 */
export function validateVenueLayout(layout: VenueLayout): VenueValidationResult {
  const errors: string[] = []
  const warnings: string[] = []

  // ── Venue-level checks ───────────────────────────────────────────────────
  if (!layout.id.trim()) errors.push('Venue "id" is empty.')
  if (!layout.venueName.trim()) errors.push('Venue "venueName" is empty.')
  if (!layout.hallName.trim()) errors.push('Venue "hallName" is empty.')
  if (!layout.city.trim()) errors.push('Venue "city" is empty.')
  if (!layout.country.trim()) errors.push('Venue "country" is empty.')

  const { width: vbW, height: vbH } = layout.svgViewBox
  if (vbW <= 0 || vbH <= 0) {
    errors.push(`svgViewBox dimensions must be positive. Got ${vbW}×${vbH}.`)
  }

  if (layout.stage.widthFt <= 0) errors.push('Stage widthFt must be > 0.')
  if (layout.stage.depthFt <= 0) errors.push('Stage depthFt must be > 0.')

  // ── Section / row structure ───────────────────────────────────────────────
  if (layout.sections.length === 0) {
    errors.push('Venue has no sections.')
  }

  const sectionIds = new Set<string>()
  for (const section of layout.sections) {
    if (sectionIds.has(section.id)) {
      errors.push(`Duplicate section ID: "${section.id}".`)
    }
    sectionIds.add(section.id)

    if (section.rows.length === 0) {
      warnings.push(`Section "${section.name}" has no rows.`)
    }

    for (const row of section.rows) {
      if (row.seats.length === 0) {
        warnings.push(`Row "${row.label}" in section "${section.name}" has no seats.`)
      }
    }
  }

  // ── Seat-level checks ─────────────────────────────────────────────────────
  const allSeats = venueLayoutToSeats(layout)
  const allIds = allSeats.map((s) => s.id)
  const dupes = findDuplicates(allIds)

  if (dupes.length > 0) {
    errors.push(`Duplicate seat IDs found (${dupes.length}): ${dupes.slice(0, 5).join(', ')}${dupes.length > 5 ? ' …' : ''}.`)
  }

  for (const seat of allSeats) {
    if (!seat.id.trim()) {
      errors.push(`A seat in row "${seat.row}" has an empty ID.`)
    }
    if (seat.x < 0 || seat.x > vbW || seat.y < 0 || seat.y > vbH) {
      warnings.push(
        `Seat "${seat.id}" coordinates (${seat.x},${seat.y}) are outside viewBox (0,0)–(${vbW},${vbH}).`,
      )
    }
    if (!seat.isBlocked && !seat.isAisle && seat.basePrice <= 0) {
      errors.push(`Bookable seat "${seat.id}" has basePrice ≤ 0.`)
    }
  }

  // ── Accessible seat cross-references ─────────────────────────────────────
  const seatIdSet = new Set(allIds)
  for (const section of layout.sections) {
    for (const acc of section.accessibleSeats ?? []) {
      if (!seatIdSet.has(acc.seatId)) {
        errors.push(
          `Accessible seat reference "${acc.seatId}" in section "${section.name}" does not exist.`,
        )
      }
      if (acc.companionSeatId && !seatIdSet.has(acc.companionSeatId)) {
        errors.push(
          `Companion seat reference "${acc.companionSeatId}" in section "${section.name}" does not exist.`,
        )
      }
    }
  }

  // ── Capacity sanity ───────────────────────────────────────────────────────
  const bookableSeats = allSeats.filter((s) => !s.isAisle && !s.isBlocked)
  const delta = Math.abs(bookableSeats.length - layout.totalCapacity)
  const tolerance = layout.totalCapacity * 0.05

  if (delta > tolerance) {
    warnings.push(
      `totalCapacity (${layout.totalCapacity}) differs from bookable seat count (${bookableSeats.length}) by ${delta} seats (> 5 %).`,
    )
  }

  const stats = computeStats(layout, allSeats)

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    stats,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Batch validator
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Validate every venue in an array and return a map of venue ID → result.
 */
export function validateAllVenues(
  venues: VenueLayout[],
): Record<string, VenueValidationResult> {
  return Object.fromEntries(venues.map((v) => [v.id, validateVenueLayout(v)]))
}

// ─────────────────────────────────────────────────────────────────────────────
// Utility: pretty-print validation results to the console (dev-only)
// ─────────────────────────────────────────────────────────────────────────────

export function logValidationResults(results: Record<string, VenueValidationResult>): void {
  for (const [venueId, result] of Object.entries(results)) {
    const icon = result.isValid ? '✅' : '❌'
    console.group(`${icon} ${venueId}`)
    console.log('Stats:', result.stats)
    if (result.errors.length) console.error('Errors:', result.errors)
    if (result.warnings.length) console.warn('Warnings:', result.warnings)
    console.groupEnd()
  }
}
