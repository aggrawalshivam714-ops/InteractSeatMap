// ─────────────────────────────────────────────────────────────────────────────
// Royal Lyceum Theatre — Victorian Intimate Horseshoe
// 260 capacity | Edinburgh, UK | Built 1883 | Victorian Gothic architecture
//
// Layout overview (top = stage):
//   Stage (proscenium, 42ft wide)
//   ── Premium Orchestra     (rows A–D, 18–22 seats, intimate stalls)
//   ── Gold Dress Circle     (rows E–G, 20–22 seats, curved mezzanine)
//   ── Silver Upper Circle   (rows H–K, 18–20 seats, curved upper tier)
//   ── Balcony               (rows L–M, 16–18 seats, steep upper curve)
//
// Characteristic: Short row lengths, tight rake, intimate atmosphere.
// ─────────────────────────────────────────────────────────────────────────────

import type { VenueLayout } from '../../types/venue'
import { generateCurvedRow, generateStraightRow } from '../venueGenerator'

const CODE = 'RLT'
const CX = 440    // Stage centreline
const FOCAL_Y = 40 // Focal centre behind stage

function curvedRow(
  rowLabel: string,
  radius: number,
  seatCount: number,
  arcDeg: number,
  basePrice: number,
  category: 'premium' | 'gold' | 'silver' | 'balcony',
  opts: {
    aisleAfterSeat?: number[]
    reservedSeats?: number[]
    accessibleSeats?: number[]
    viewDescription?: string
  } = {},
) {
  return {
    id: `${CODE}-ROW-${rowLabel}`,
    label: rowLabel,
    seatCount,
    arrangement: 'curved' as const,
    startX: CX,
    startY: FOCAL_Y + radius,
    radius,
    arcAngleDeg: arcDeg,
    aisleAfterSeat: opts.aisleAfterSeat,
    seats: generateCurvedRow({
      venueCode: CODE,
      centerX: CX,
      centerY: FOCAL_Y,
      radius,
      arcAngleDeg: arcDeg,
      rowLabel,
      seatCount,
      category,
      basePrice,
      ...opts,
    }),
  }
}

function straightRow(
  rowLabel: string,
  y: number,
  seatCount: number,
  basePrice: number,
  category: 'premium' | 'gold' | 'silver' | 'balcony',
  opts: {
    aisleAfterSeat?: number[]
    reservedSeats?: number[]
    accessibleSeats?: number[]
    viewDescription?: string
  } = {},
) {
  const spacing = 26
  const totalWidth = (seatCount - 1) * spacing
  const startX = CX - totalWidth / 2

  return {
    id: `${CODE}-ROW-${rowLabel}`,
    label: rowLabel,
    seatCount,
    arrangement: 'straight' as const,
    startX,
    startY: y,
    seats: generateStraightRow({
      venueCode: CODE,
      startX,
      y,
      seatCount,
      seatSpacingPx: spacing,
      rowLabel,
      category,
      basePrice,
      ...opts,
    }),
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTIONS
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. Premium Orchestra (rows A–D, ground level stalls) ─────────────────────
const premiumOrchestra = {
  id: 'premium-orchestra',
  name: 'Premium Orchestra',
  category: 'premium' as const,
  description: 'Intimate front-of-house seating with superb stage proximity',
  elevation: 'Ground Level — Stalls',
  color: '#F59E0B',
  rows: [
    straightRow('A', 145, 18, 155, 'premium', {
      aisleAfterSeat: [5, 13],
      accessibleSeats: [1, 18],
      viewDescription: 'Front-row intimacy — exceptional detail and actor expressions',
    }),
    straightRow('B', 175, 20, 145, 'premium', {
      aisleAfterSeat: [5, 15],
      viewDescription: 'Excellent close-up view with natural acoustic warmth',
    }),
    straightRow('C', 205, 22, 135, 'premium', {
      aisleAfterSeat: [5, 17],
      viewDescription: 'Prime centre stalls with perfect sightlines',
    }),
    straightRow('D', 235, 22, 125, 'premium', {
      aisleAfterSeat: [5, 17],
      reservedSeats: [11, 12],
      viewDescription: 'Superb centre stalls view with balanced sound',
    }),
  ],
  accessibleSeats: [
    {
      seatId: `${CODE}-A-1`,
      companionSeatId: `${CODE}-A-2`,
      wheelchairBay: true,
      hearingLoopZone: true,
      stepFreeAccess: true,
    },
    {
      seatId: `${CODE}-A-18`,
      companionSeatId: `${CODE}-A-17`,
      wheelchairBay: true,
      hearingLoopZone: true,
      stepFreeAccess: true,
    },
  ],
}

// ── 2. Gold Dress Circle (rows E–G, mezzanine) ───────────────────────────────
const goldDressCircle = {
  id: 'gold-dress-circle',
  name: 'Gold Dress Circle',
  category: 'gold' as const,
  description: 'The Lyceum\'s signature dress circle — elegant elevated seating',
  elevation: 'Dress Circle — First Tier',
  color: '#EAB308',
  rows: [
    curvedRow('E', 280, 20, 78, 110, 'gold', {
      aisleAfterSeat: [4, 16],
      accessibleSeats: [1, 20],
      viewDescription: 'Elevated intimate view — hearing loop zone',
    }),
    curvedRow('F', 310, 22, 82, 100, 'gold', {
      aisleAfterSeat: [4, 18],
      viewDescription: 'Good elevated view of full stage and proscenium arch',
    }),
    curvedRow('G', 340, 22, 86, 92, 'gold', {
      aisleAfterSeat: [4, 18],
      reservedSeats: [11, 12],
      viewDescription: 'Wide elevated view — gentle acoustic depth',
    }),
  ],
  accessibleSeats: [
    {
      seatId: `${CODE}-E-1`,
      companionSeatId: `${CODE}-E-2`,
      wheelchairBay: false,
      hearingLoopZone: true,
      stepFreeAccess: false,
    },
    {
      seatId: `${CODE}-E-20`,
      companionSeatId: `${CODE}-E-19`,
      wheelchairBay: false,
      hearingLoopZone: true,
      stepFreeAccess: false,
    },
  ],
}

// ── 3. Silver Upper Circle (rows H–K) ────────────────────────────────────────
const silverUpperCircle = {
  id: 'silver-upper-circle',
  name: 'Silver Upper Circle',
  category: 'silver' as const,
  description: 'Upper tier with a broad view across the whole stage',
  elevation: 'Upper Circle — Second Tier',
  color: '#94A3B8',
  rows: [
    curvedRow('H', 390, 20, 84, 80, 'silver', {
      aisleAfterSeat: [4, 16],
      viewDescription: 'Elevated broad view — full stage geometry visible',
    }),
    curvedRow('J', 420, 22, 88, 75, 'silver', {
      aisleAfterSeat: [4, 18],
      viewDescription: 'Upper circle central — clear sightlines across stage',
    }),
    curvedRow('K', 450, 22, 90, 70, 'silver', {
      aisleAfterSeat: [4, 18],
      reservedSeats: [10, 11],
      viewDescription: 'Upper circle rear — full overview of stage action',
    }),
  ],
}

// ── 4. Balcony (rows L–M, steep upper rake) ──────────────────────────────────
const balcony = {
  id: 'balcony',
  name: 'Balcony',
  category: 'balcony' as const,
  description: 'The highest tier — budget-friendly with a sweeping top-down view',
  elevation: 'Balcony — Upper Tier',
  color: '#64748B',
  rows: [
    curvedRow('L', 495, 18, 80, 55, 'balcony', {
      aisleAfterSeat: [4, 14],
      viewDescription: 'Dramatic top-down perspective from the Victorian gallery',
    }),
    curvedRow('M', 525, 20, 84, 50, 'balcony', {
      aisleAfterSeat: [4, 16],
      reservedSeats: [9, 10],
      viewDescription: 'Highest tier — full house ambiance and top-down sightlines',
    }),
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORTED VENUE LAYOUT
// ─────────────────────────────────────────────────────────────────────────────

export const ROYAL_LYCEUM_THEATRE: VenueLayout = {
  id: 'royal-lyceum-theatre',
  venueName: 'The Royal Lyceum Theatre',
  hallName: 'The Lyceum Auditorium',
  city: 'Edinburgh',
  country: 'United Kingdom',
  totalCapacity: 246,
  architectureStyle: 'Victorian Gothic',
  yearBuilt: 1883,
  svgViewBox: { width: 880, height: 680 },
  stage: {
    widthFt: 42,
    depthFt: 32,
    prosceniumWidthFt: 38,
    stageType: 'proscenium',
  },
  sections: [
    premiumOrchestra,
    goldDressCircle,
    silverUpperCircle,
    balcony,
  ],
  metadata: {
    hasRoyalBoxes: false,
    hasOrchestralPit: true,
    acousticRating: 'Superior',
    accessibilityLevel: 'full',
    bio: 'The Royal Lyceum Theatre has been Edinburgh\'s foremost theatrical venue since 1883. Known for its intimate Victorian horseshoe design and outstanding acoustics, the Lyceum has staged legendary productions from Shakespeare to contemporary Scottish drama.',
    amenities: ['Pre-Show Dining', 'Licensed Bar', 'Programme Bookshop', 'Cloakroom Service', 'Assisted Listening Devices'],
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
  },
}
