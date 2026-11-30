// ─────────────────────────────────────────────────────────────────────────────
// Venue Generator Utilities
// Pure functions that produce VenueSeat arrays from row-level parameters.
// All coordinate math is deterministic so the output is stable across builds.
// ─────────────────────────────────────────────────────────────────────────────

import type {
  VenueSeat,
  VenueRow,
  VenueSection,
  VenueLayout,
  SeatCategory,
  VenueSeatStatus,
} from '../types/venue'

// ─────────────────────────────────────────────────────────────────────────────
// Low-level seat factories
// ─────────────────────────────────────────────────────────────────────────────

export interface CurvedRowOptions {
  venueCode: string
  centerX: number
  centerY: number
  radius: number
  /** Total angular sweep in degrees (symmetric about 0°) */
  arcAngleDeg: number
  rowLabel: string
  seatCount: number
  category: SeatCategory
  basePrice: number
  startSeatNumber?: number
  /** Seat numbers (1-based) after which an aisle gap is added */
  aisleAfterSeat?: number[]
  /** Seat numbers that should be pre-reserved */
  reservedSeats?: number[]
  /** Seat numbers designated as accessible spaces */
  accessibleSeats?: number[]
  viewDescription?: string
}

/**
 * Generate a curved row of seats arranged along a circular arc.
 *
 * SVG coordinate convention: y increases downward.
 * Angle 0° = bottom of the circle (closest to stage), ±90° = side extremes.
 */
export function generateCurvedRow(opts: CurvedRowOptions): VenueSeat[] {
  const {
    venueCode,
    centerX,
    centerY,
    radius,
    arcAngleDeg,
    rowLabel,
    seatCount,
    category,
    basePrice,
    startSeatNumber = 1,
    aisleAfterSeat = [],
    reservedSeats = [],
    accessibleSeats = [],
    viewDescription,
  } = opts

  const seats: VenueSeat[] = []
  const halfArc = arcAngleDeg / 2
  const step = arcAngleDeg / (seatCount - 1 || 1)

  for (let i = 0; i < seatCount; i++) {
    const seatNumber = startSeatNumber + i
    // Angle measured from the bottom of the arc (stage direction)
    const angleDeg = -halfArc + i * step
    const angleRad = (angleDeg * Math.PI) / 180

    // x: horizontal position (negative = left, positive = right)
    // y: positive because seats fan downward away from stage at top in SVG coords
    const x = Math.round(centerX + radius * Math.sin(angleRad))
    const y = Math.round(centerY + radius * Math.cos(angleRad))

    const isAccessible = accessibleSeats.includes(seatNumber)
    const isReserved = reservedSeats.includes(seatNumber)

    let status: VenueSeatStatus = 'available'
    if (isAccessible) status = 'accessible'
    else if (isReserved) status = 'reserved'

    const seat: VenueSeat = {
      id: `${venueCode}-${rowLabel}-${seatNumber}`,
      row: rowLabel,
      number: seatNumber,
      category,
      basePrice,
      x,
      y,
      angle: Math.round(angleDeg),
      status,
      isAccessible,
      viewDescription,
    }

    seats.push(seat)

    // Insert an aisle marker after this seat if required
    if (aisleAfterSeat.includes(seatNumber)) {
      seats.push(createAisleMarker(venueCode, rowLabel, seatNumber, x + 14, y, category))
    }
  }

  return seats
}

// ─────────────────────────────────────────────────────────────────────────────

export interface StraightRowOptions {
  venueCode: string
  startX: number
  y: number
  seatCount: number
  seatSpacingPx?: number
  rowLabel: string
  category: SeatCategory
  basePrice: number
  startSeatNumber?: number
  aisleAfterSeat?: number[]
  reservedSeats?: number[]
  accessibleSeats?: number[]
  viewDescription?: string
}

/**
 * Generate a perfectly horizontal (straight) row of seats.
 */
export function generateStraightRow(opts: StraightRowOptions): VenueSeat[] {
  const {
    venueCode,
    startX,
    y,
    seatCount,
    seatSpacingPx = 24,
    rowLabel,
    category,
    basePrice,
    startSeatNumber = 1,
    aisleAfterSeat = [],
    reservedSeats = [],
    accessibleSeats = [],
    viewDescription,
  } = opts

  const seats: VenueSeat[] = []
  let xCursor = startX

  for (let i = 0; i < seatCount; i++) {
    const seatNumber = startSeatNumber + i

    // Insert aisle gap before this seat if the previous seat triggered one
    if (i > 0 && aisleAfterSeat.includes(seatNumber - 1)) {
      xCursor += seatSpacingPx * 0.6 // narrower than a seat
    }

    const isAccessible = accessibleSeats.includes(seatNumber)
    const isReserved = reservedSeats.includes(seatNumber)

    let status: VenueSeatStatus = 'available'
    if (isAccessible) status = 'accessible'
    else if (isReserved) status = 'reserved'

    seats.push({
      id: `${venueCode}-${rowLabel}-${seatNumber}`,
      row: rowLabel,
      number: seatNumber,
      category,
      basePrice,
      x: Math.round(xCursor),
      y,
      status,
      isAccessible,
      viewDescription,
    })

    xCursor += seatSpacingPx
  }

  return seats
}

// ─────────────────────────────────────────────────────────────────────────────

export interface AngledRowOptions {
  venueCode: string
  centerX: number
  centerY: number
  /** Angle of the row's main axis in degrees (0 = horizontal, +90 = vertical) */
  angleDeg: number
  seatCount: number
  seatSpacingPx?: number
  rowLabel: string
  category: SeatCategory
  basePrice: number
  startSeatNumber?: number
  reservedSeats?: number[]
  viewDescription?: string
  notes?: string
}

/**
 * Generate a row of seats rotated at an arbitrary angle — used for box seating.
 */
export function generateAngledRow(opts: AngledRowOptions): VenueSeat[] {
  const {
    venueCode,
    centerX,
    centerY,
    angleDeg,
    seatCount,
    seatSpacingPx = 22,
    rowLabel,
    category,
    basePrice,
    startSeatNumber = 1,
    reservedSeats = [],
    viewDescription,
    notes,
  } = opts

  const seats: VenueSeat[] = []
  const angleRad = (angleDeg * Math.PI) / 180
  const totalWidth = (seatCount - 1) * seatSpacingPx
  const halfW = totalWidth / 2

  for (let i = 0; i < seatCount; i++) {
    const seatNumber = startSeatNumber + i
    const offset = -halfW + i * seatSpacingPx
    const x = Math.round(centerX + offset * Math.cos(angleRad))
    const y = Math.round(centerY + offset * Math.sin(angleRad))

    const isReserved = reservedSeats.includes(seatNumber)

    seats.push({
      id: `${venueCode}-${rowLabel}-${seatNumber}`,
      row: rowLabel,
      number: seatNumber,
      category,
      basePrice,
      x,
      y,
      angle: angleDeg,
      status: isReserved ? 'reserved' : 'available',
      viewDescription,
      notes,
    })
  }

  return seats
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function createAisleMarker(
  venueCode: string,
  rowLabel: string,
  afterSeatNumber: number,
  x: number,
  y: number,
  category: SeatCategory,
): VenueSeat {
  return {
    id: `${venueCode}-${rowLabel}-AISLE-${afterSeatNumber}`,
    row: rowLabel,
    number: -1,
    category,
    basePrice: 0,
    x,
    y,
    status: 'blocked',
    isAisle: true,
    isBlocked: true,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// High-level flattening helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Extract every VenueSeat from every section and row of a layout */
export function venueLayoutToSeats(layout: VenueLayout): VenueSeat[] {
  const seats: VenueSeat[] = []
  for (const section of layout.sections) {
    for (const row of section.rows) {
      seats.push(...row.seats)
    }
  }
  return seats
}

/** Extract all rows from a layout in declaration order */
export function venueLayoutToRows(layout: VenueLayout): VenueRow[] {
  return layout.sections.flatMap((s) => s.rows)
}

/** Extract all sections from a layout */
export function venueLayoutToSections(layout: VenueLayout): VenueSection[] {
  return layout.sections
}

/** Look up a single seat by its unique ID across the whole layout */
export function findSeatById(layout: VenueLayout, seatId: string): VenueSeat | undefined {
  for (const section of layout.sections) {
    for (const row of section.rows) {
      const found = row.seats.find((s) => s.id === seatId)
      if (found) return found
    }
  }
  return undefined
}

/** Return only selectable (non-blocked, non-aisle) seats */
export function getBookableSeats(layout: VenueLayout): VenueSeat[] {
  return venueLayoutToSeats(layout).filter((s) => !s.isAisle && !s.isBlocked)
}

/** Count bookable seats by category */
export function countSeatsByCategory(
  layout: VenueLayout,
): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const seat of getBookableSeats(layout)) {
    counts[seat.category] = (counts[seat.category] ?? 0) + 1
  }
  return counts
}
