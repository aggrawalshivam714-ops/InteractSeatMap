// ─────────────────────────────────────────────────────────────────────────────
// Venue Dataset Type Definitions
// Separate from the runtime Seat/TheatreConfig types — these describe the
// static, declarative layout data bundled with the app.
// ─────────────────────────────────────────────────────────────────────────────

/** Primary pricing/zone category for a seat in the venue dataset */
export type SeatCategory = 'premium' | 'gold' | 'silver' | 'balcony'

/** Physical arrangement of seats within a row */
export type SeatArrangement = 'curved' | 'straight' | 'angled' | 'box'

/** Aisle position relative to a seat */
export type AislePosition = 'left' | 'right' | 'center' | 'none'

/** Stage architectural type */
export type StageType = 'proscenium' | 'thrust' | 'in-the-round' | 'traverse'

/** Accessibility level for the whole venue */
export type AccessibilityLevel = 'full' | 'partial' | 'limited'

/** Runtime status of a seat in the dataset (before booking layer is applied) */
export type VenueSeatStatus = 'available' | 'reserved' | 'blocked' | 'accessible'

// ─────────────────────────────────────────────────────────────────────────────
// Stage
// ─────────────────────────────────────────────────────────────────────────────

export interface VenueStageDimensions {
  widthFt: number
  depthFt: number
  /** Opening of the proscenium arch in feet */
  prosceniumWidthFt?: number
  /** Thrust extension depth beyond the proscenium line in feet */
  thrustDepthFt?: number
  stageType: StageType
}

// ─────────────────────────────────────────────────────────────────────────────
// Accessibility
// ─────────────────────────────────────────────────────────────────────────────

export interface VenueAccessibleSeat {
  /** Must match the corresponding VenueSeat.id */
  seatId: string
  /** Companion / carer seat adjacent to the accessible space */
  companionSeatId?: string
  wheelchairBay: boolean
  hearingLoopZone: boolean
  stepFreeAccess: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// Seat
// ─────────────────────────────────────────────────────────────────────────────

export interface VenueSeat {
  /** Globally unique identifier — format: "<VENUE_CODE>-<ROW>-<NUMBER>" */
  id: string
  /** Row label as it appears on a ticket, e.g. "A", "B", "AA" */
  row: string
  /** Seat number within the row */
  number: number
  /** Pricing/zone category */
  category: SeatCategory
  /** Base price in USD before any dynamic pricing */
  basePrice: number
  /** SVG x-coordinate (px) in the venue's viewBox coordinate space */
  x: number
  /** SVG y-coordinate (px) in the venue's viewBox coordinate space */
  y: number
  /** Rotation angle in degrees for angled / box seats */
  angle?: number
  /** Pre-set availability status */
  status: VenueSeatStatus
  /** True when this position is an aisle gap — no physical seat */
  isAisle?: boolean
  /** True when blocked from sale (pillar obstruction, staging, etc.) */
  isBlocked?: boolean
  /** True when this is a designated wheelchair / accessible space */
  isAccessible?: boolean
  /** Short human-readable description of the view quality */
  viewDescription?: string
  /** Additional notes shown in the booking UI tooltip */
  notes?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Row
// ─────────────────────────────────────────────────────────────────────────────

export interface VenueRow {
  /** Unique within the section — typically "<SECTION_ID>-ROW-<LABEL>" */
  id: string
  /** Display label printed on tickets, e.g. "A", "B", "AA" */
  label: string
  /** Number of physical seats (excluding aisle gaps) */
  seatCount: number
  arrangement: SeatArrangement
  /** SVG x start coordinate for straight / angled rows */
  startX: number
  /** SVG y coordinate for the row */
  startY: number
  /** Arc radius in px — required for curved rows */
  radius?: number
  /** Total angular sweep in degrees — required for curved rows */
  arcAngleDeg?: number
  /**
   * Seat numbers after which a visual aisle gap should be inserted.
   * E.g. [5, 20] inserts a gap after seats 5 and 20.
   */
  aisleAfterSeat?: number[]
  /** Pre-generated seat objects for this row */
  seats: VenueSeat[]
}

// ─────────────────────────────────────────────────────────────────────────────
// Section
// ─────────────────────────────────────────────────────────────────────────────

export interface VenueSection {
  /** Unique within the venue, e.g. "premium-stalls", "gold-circle" */
  id: string
  /** Display name shown in the UI, e.g. "Premium Stalls" */
  name: string
  /** Overall zone category — determines pricing tier */
  category: SeatCategory
  /** Short marketing description shown in the legend */
  description: string
  /** Physical level description, e.g. "Ground Level", "Mezzanine" */
  elevation: string
  /** Hex colour used to tint seats in the SVG map */
  color: string
  rows: VenueRow[]
  /** Accessible seat metadata for seats within this section */
  accessibleSeats?: VenueAccessibleSeat[]
}

// ─────────────────────────────────────────────────────────────────────────────
// Venue Layout (top-level dataset record)
// ─────────────────────────────────────────────────────────────────────────────

export interface VenueMetadata {
  hasRoyalBoxes: boolean
  hasOrchestralPit: boolean
  /** Text rating such as "Exceptional", "Superior", "Good" */
  acousticRating: string
  accessibilityLevel: AccessibilityLevel
  /** URL path to a venue photo used in the EventDetails page */
  imageUrl?: string
  /** Short paragraph shown in venue info cards */
  bio?: string
  amenities?: string[]
}

export interface VenueLayout {
  /** Unique dataset identifier, e.g. "lumina-grand-opera" */
  id: string
  venueName: string
  hallName: string
  city: string
  country: string
  totalCapacity: number
  architectureStyle: string
  yearBuilt?: number
  /** Coordinate space for all SVG rendering — seats' x/y live inside this */
  svgViewBox: { width: number; height: number }
  stage: VenueStageDimensions
  sections: VenueSection[]
  metadata: VenueMetadata
}

// ─────────────────────────────────────────────────────────────────────────────
// Validation Result
// ─────────────────────────────────────────────────────────────────────────────

export interface VenueValidationStats {
  totalSeats: number
  sections: number
  rows: number
  accessibleSeats: number
  blockedSeats: number
  availableSeats: number
}

export interface VenueValidationResult {
  isValid: boolean
  errors: string[]
  warnings: string[]
  stats: VenueValidationStats
}
