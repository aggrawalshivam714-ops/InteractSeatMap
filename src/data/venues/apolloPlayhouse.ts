// ─────────────────────────────────────────────────────────────────────────────
// Apollo Playhouse — Art Deco Fan-Shaped Comedy & Variety Hall
// 276 capacity | New York, USA | Built 1932 | Art Deco architecture
//
// Layout overview (top = stage with thrust extension):
//   Stage (thrust, 38ft wide with 12ft thrust apron extending downward)
//   ── Premium Stalls     (rows A–D, fan-shaped stalls hugging the thrust stage)
//   ── Gold Loge          (rows E–G, shallow-arc mezzanine tier)
//   ── Silver Rear Stalls (rows H–K, fan-shaped rear stalls)
//   ── Balcony            (rows L–M, curved upper tier)
// ─────────────────────────────────────────────────────────────────────────────

import type { VenueLayout } from '../../types/venue'
import { generateCurvedRow, generateStraightRow } from '../venueGenerator'

const CODE = 'APL'
const CX = 440
const FOCAL_Y = 50

// Helper: fan-shaped row
function fanRow(
  rowLabel: string,
  y: number,
  seatCount: number,
  basePrice: number,
  category: 'premium' | 'gold' | 'silver' | 'balcony',
  fanSpread: number,
  opts: {
    aisleAfterSeat?: number[]
    reservedSeats?: number[]
    accessibleSeats?: number[]
    viewDescription?: string
  } = {},
) {
  const totalWidth = (seatCount - 1) * fanSpread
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
      seatSpacingPx: fanSpread,
      rowLabel,
      category,
      basePrice,
      ...opts,
    }),
  }
}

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

// ─────────────────────────────────────────────────────────────────────────────
// SECTIONS
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. Premium Stalls (rows A–D, fan-shaped around thrust) ───────────────────
const premiumStalls = {
  id: 'premium-stalls',
  name: 'Premium Stalls',
  category: 'premium' as const,
  description: 'Thrust-stage proximity with an immersive fan-shaped layout',
  elevation: 'Ground Level — Thrust Apron',
  color: '#F59E0B',
  rows: [
    fanRow('A', 160, 20, 145, 'premium', 25, {
      aisleAfterSeat: [5, 15],
      accessibleSeats: [1, 20],
      viewDescription: 'Front thrust apron — exceptional comic immersion',
    }),
    fanRow('B', 190, 22, 135, 'premium', 26, {
      aisleAfterSeat: [5, 17],
      viewDescription: 'Intimate close-up perspective of thrust stage',
    }),
    fanRow('C', 220, 24, 125, 'premium', 27, {
      aisleAfterSeat: [5, 19],
      viewDescription: 'Full-stage sightlines with unobstructed sightlines',
    }),
    fanRow('D', 250, 26, 115, 'premium', 28, {
      aisleAfterSeat: [6, 20],
      reservedSeats: [13, 14],
      viewDescription: 'Prime central stalls view',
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
      seatId: `${CODE}-A-20`,
      companionSeatId: `${CODE}-A-19`,
      wheelchairBay: true,
      hearingLoopZone: true,
      stepFreeAccess: true,
    },
  ],
}

// ── 2. Gold Loge (rows E–G, shallow-arc loge seating) ────────────────────────
const goldLoge = {
  id: 'gold-loge',
  name: 'Gold Loge',
  category: 'gold' as const,
  description: 'Art Deco loge seating — slightly elevated with a wide stage panorama',
  elevation: 'Loge Level — First Tier',
  color: '#EAB308',
  rows: [
    curvedRow('E', 290, 22, 76, 110, 'gold', {
      aisleAfterSeat: [4, 18],
      accessibleSeats: [1, 22],
      viewDescription: 'Loge vantage — full stage width and thrust apron visible',
    }),
    curvedRow('F', 320, 24, 80, 100, 'gold', {
      aisleAfterSeat: [5, 19],
      viewDescription: 'Wide loge perspective — perfect comedy timing sightline',
    }),
    curvedRow('G', 350, 26, 84, 92, 'gold', {
      aisleAfterSeat: [5, 21],
      reservedSeats: [12, 13],
      viewDescription: 'Rear loge — broad auditorium acoustic depth',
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
      seatId: `${CODE}-E-22`,
      companionSeatId: `${CODE}-E-21`,
      wheelchairBay: false,
      hearingLoopZone: true,
      stepFreeAccess: false,
    },
  ],
}

// ── 3. Silver Rear Stalls (rows H–K) ────────────────────────────────────────
const silverRearStalls = {
  id: 'silver-rear-stalls',
  name: 'Silver Rear Stalls',
  category: 'silver' as const,
  description: 'Rear stalls with broad sightlines at an accessible price point',
  elevation: 'Ground Level — Rear Stalls',
  color: '#94A3B8',
  rows: [
    fanRow('H', 400, 24, 82, 'silver', 28, {
      aisleAfterSeat: [5, 19],
      accessibleSeats: [1, 24],
      viewDescription: 'Rear stalls — full stage and thrust action visible',
    }),
    fanRow('J', 430, 26, 76, 'silver', 28, {
      aisleAfterSeat: [5, 21],
      viewDescription: 'Broad rear stalls sightline',
    }),
    fanRow('K', 460, 28, 70, 'silver', 29, {
      aisleAfterSeat: [6, 22],
      reservedSeats: [14, 15],
      viewDescription: 'Rear stalls — clear direct audio projection',
    }),
  ],
  accessibleSeats: [
    {
      seatId: `${CODE}-H-1`,
      companionSeatId: `${CODE}-H-2`,
      wheelchairBay: true,
      hearingLoopZone: false,
      stepFreeAccess: true,
    },
    {
      seatId: `${CODE}-H-24`,
      companionSeatId: `${CODE}-H-23`,
      wheelchairBay: true,
      hearingLoopZone: false,
      stepFreeAccess: true,
    },
  ],
}

// ── 4. Balcony (rows L–M, curved upper tier) ─────────────────────────────────
const balcony = {
  id: 'balcony',
  name: 'Balcony',
  category: 'balcony' as const,
  description: 'Upper balcony — sweeping view with classic music-hall ambiance',
  elevation: 'Upper Balcony',
  color: '#64748B',
  rows: [
    curvedRow('L', 510, 20, 80, 55, 'balcony', {
      aisleAfterSeat: [4, 16],
      viewDescription: 'Upper balcony — full stage and thrust apron visible',
    }),
    curvedRow('M', 540, 22, 84, 50, 'balcony', {
      aisleAfterSeat: [4, 18],
      reservedSeats: [11],
      viewDescription: 'Highest tier — dramatic overhead view of performers',
    }),
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORTED VENUE LAYOUT
// ─────────────────────────────────────────────────────────────────────────────

export const APOLLO_PLAYHOUSE: VenueLayout = {
  id: 'apollo-playhouse',
  venueName: 'The Apollo Playhouse',
  hallName: 'The Apollo Main Stage',
  city: 'New York',
  country: 'United States',
  totalCapacity: 284,
  architectureStyle: 'Art Deco',
  yearBuilt: 1932,
  svgViewBox: { width: 880, height: 680 },
  stage: {
    widthFt: 38,
    depthFt: 28,
    prosceniumWidthFt: 34,
    thrustDepthFt: 12,
    stageType: 'thrust',
  },
  sections: [
    premiumStalls,
    goldLoge,
    silverRearStalls,
    balcony,
  ],
  metadata: {
    hasRoyalBoxes: false,
    hasOrchestralPit: false,
    acousticRating: 'Superior',
    accessibilityLevel: 'full',
    bio: 'The Apollo Playhouse opened in 1932 as one of Midtown Manhattan\'s finest Art Deco entertainment palaces. Its fan-shaped auditorium and thrust stage make it the city\'s premier venue for comedy, variety, and contemporary drama.',
    amenities: ['Full-Service Bar', 'Merchandise Stand', 'All-Gender Restrooms', 'Coat Check', 'Nearby Parking Garage'],
    imageUrl: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=80',
  },
}
