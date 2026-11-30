// ─────────────────────────────────────────────────────────────────────────────
// Lumina Grand Opera House — Classic Horseshoe Proscenium Theatre
// 1,450 capacity | London, UK | Built 1897 | Baroque Revival architecture
//
// Layout overview (top = stage):
//   Stage (proscenium, 60ft wide)
//   ── Royal VIP Orchestra  (rows A–B, curved concentric)
//   ── Premium Stalls       (rows C–E, curved concentric)
//   ── Gold Circle          (rows F–H, curved mezzanine tier)
//   ── Silver Mezzanine     (rows J–L, curved upper tier)
//   ── Balcony              (rows M–N, steep upper balcony)
//   ── Royal Boxes Left     (4 seats × 2 suites, angled inward)
//   ── Royal Boxes Right    (4 seats × 2 suites, angled inward)
// ─────────────────────────────────────────────────────────────────────────────

import type { VenueLayout } from '../../types/venue'
import { generateCurvedRow, generateAngledRow } from '../venueGenerator'

const CODE = 'LGO'
const CX = 500     // Stage horizontal centreline
const FOCAL_Y = 45 // Acoustic focal center point behind stage apron

// ── Helper: build a single curved section row ────────────────────────────────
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
// SECTION DEFINITIONS
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. Royal VIP Orchestra (rows A–B) ───────────────────────────────────────
const royalVIPOrchestra = {
  id: 'royal-vip-orchestra',
  name: 'Royal VIP Orchestra',
  category: 'premium' as const,
  description: 'Premier front-of-house seating with unobstructed centrestage views',
  elevation: 'Ground Level — Front',
  color: '#F59E0B', // amber gold
  rows: [
    curvedRow('A', 125, 22, 66, 185, 'premium', {
      aisleAfterSeat: [5, 17],
      accessibleSeats: [1, 22],
      viewDescription: 'Exceptional centrestage view — intimate artist proximity',
    }),
    curvedRow('B', 155, 24, 72, 175, 'premium', {
      aisleAfterSeat: [6, 18],
      reservedSeats: [11, 12, 13],
      viewDescription: 'Superb centrestage sightlines with optimal acoustics',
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
      seatId: `${CODE}-A-22`,
      companionSeatId: `${CODE}-A-21`,
      wheelchairBay: true,
      hearingLoopZone: true,
      stepFreeAccess: true,
    },
  ],
}

// ── 2. Premium Stalls (rows C–E) ────────────────────────────────────────────
const premiumStalls = {
  id: 'premium-stalls',
  name: 'Premium Stalls',
  category: 'premium' as const,
  description: 'Outstanding sightlines from the heart of the central stalls',
  elevation: 'Ground Level — Centre',
  color: '#D97706',
  rows: [
    curvedRow('C', 190, 28, 78, 155, 'premium', {
      aisleAfterSeat: [5, 23],
      viewDescription: 'Outstanding full-stage visual expanse',
    }),
    curvedRow('D', 220, 30, 82, 145, 'premium', {
      aisleAfterSeat: [5, 25],
      reservedSeats: [14, 15],
      accessibleSeats: [1, 30],
      viewDescription: 'Excellent central stalls perspective',
    }),
    curvedRow('E', 250, 32, 86, 135, 'premium', {
      aisleAfterSeat: [6, 26],
      viewDescription: 'Very good full-stage view with natural vocal resonance',
    }),
  ],
  accessibleSeats: [
    {
      seatId: `${CODE}-D-1`,
      companionSeatId: `${CODE}-D-2`,
      wheelchairBay: true,
      hearingLoopZone: true,
      stepFreeAccess: true,
    },
    {
      seatId: `${CODE}-D-30`,
      companionSeatId: `${CODE}-D-29`,
      wheelchairBay: true,
      hearingLoopZone: true,
      stepFreeAccess: true,
    },
  ],
}

// ── 3. Gold Circle (rows F–H, first elevated mezzanine) ─────────────────────
const goldCircle = {
  id: 'gold-circle',
  name: 'Gold Circle',
  category: 'gold' as const,
  description: 'Elevated mezzanine seating with sweeping panoramic sightlines',
  elevation: 'Mezzanine — First Tier',
  color: '#EAB308',
  rows: [
    curvedRow('F', 305, 30, 90, 125, 'gold', {
      aisleAfterSeat: [5, 25],
      accessibleSeats: [1, 30],
      viewDescription: 'Elevated panoramic view — clear view of the entire orchestra',
    }),
    curvedRow('G', 335, 32, 94, 115, 'gold', {
      aisleAfterSeat: [6, 26],
      reservedSeats: [15, 16],
      viewDescription: 'Sweeping dress circle view with gentle elevation',
    }),
    curvedRow('H', 365, 32, 96, 110, 'gold', {
      aisleAfterSeat: [6, 26],
      viewDescription: 'Upper dress circle — balanced visual and acoustic clarity',
    }),
  ],
  accessibleSeats: [
    {
      seatId: `${CODE}-F-1`,
      companionSeatId: `${CODE}-F-2`,
      wheelchairBay: false,
      hearingLoopZone: true,
      stepFreeAccess: false,
    },
    {
      seatId: `${CODE}-F-30`,
      companionSeatId: `${CODE}-F-29`,
      wheelchairBay: false,
      hearingLoopZone: true,
      stepFreeAccess: false,
    },
  ],
}

// ── 4. Silver Mezzanine (rows J–L, second elevated tier) ────────────────────
const silverMezzanine = {
  id: 'silver-mezzanine',
  name: 'Silver Mezzanine',
  category: 'silver' as const,
  description: 'Upper mezzanine with excellent perspective across the full stage',
  elevation: 'Mezzanine — Second Tier',
  color: '#94A3B8',
  rows: [
    curvedRow('J', 415, 28, 92, 90, 'silver', {
      aisleAfterSeat: [5, 23],
      viewDescription: 'Elevated upper tier — full proscenium and fly tower visible',
    }),
    curvedRow('K', 445, 30, 96, 85, 'silver', {
      aisleAfterSeat: [5, 25],
      viewDescription: 'Upper circle view with full acoustic projection',
    }),
    curvedRow('L', 475, 30, 98, 80, 'silver', {
      aisleAfterSeat: [5, 25],
      reservedSeats: [14, 15],
      viewDescription: 'Second tier rear — broad theatrical vantage',
    }),
  ],
}

// ── 5. Balcony (rows M–N, uppermost gallery) ────────────────────────────────
const balcony = {
  id: 'balcony',
  name: 'Balcony',
  category: 'balcony' as const,
  description: 'Uppermost tier — budget-friendly with a dramatic overhead perspective',
  elevation: 'Upper Balcony',
  color: '#64748B',
  rows: [
    curvedRow('M', 525, 26, 92, 65, 'balcony', {
      aisleAfterSeat: [5, 21],
      viewDescription: 'Dramatic bird\'s-eye view — full stage geometry visible',
    }),
    curvedRow('N', 555, 28, 96, 60, 'balcony', {
      aisleAfterSeat: [5, 23],
      reservedSeats: [13, 14],
      viewDescription: 'Highest tier — grand auditorium ambiance and choral resonance',
    }),
  ],
}

// ── 6. Royal Boxes — Left ────────────────────────────────────────────────────
const royalBoxesLeft = {
  id: 'royal-boxes-left',
  name: 'Royal Boxes — Left',
  category: 'premium' as const,
  description: 'Private historic boxes with an intimate stage-right vantage point',
  elevation: 'Box Level — Stage Right',
  color: '#F59E0B',
  rows: [
    {
      id: `${CODE}-ROW-BOX-L1`,
      label: 'BL1',
      seatCount: 4,
      arrangement: 'angled' as const,
      startX: 135,
      startY: 200,
      seats: generateAngledRow({
        venueCode: CODE,
        centerX: 135,
        centerY: 200,
        angleDeg: 24,
        seatCount: 4,
        seatSpacingPx: 22,
        rowLabel: 'BL1',
        category: 'premium',
        basePrice: 220,
        viewDescription: 'Exclusive royal box suite — private stage-right perspective',
        notes: 'Complimentary champagne service included with box reservation',
      }),
    },
    {
      id: `${CODE}-ROW-BOX-L2`,
      label: 'BL2',
      seatCount: 4,
      arrangement: 'angled' as const,
      startX: 125,
      startY: 250,
      seats: generateAngledRow({
        venueCode: CODE,
        centerX: 125,
        centerY: 250,
        angleDeg: 28,
        seatCount: 4,
        seatSpacingPx: 22,
        rowLabel: 'BL2',
        category: 'premium',
        basePrice: 210,
        viewDescription: 'Private lower suite with plush armchairs',
        notes: 'Private coat check and dedicated box attendant',
      }),
    },
  ],
}

// ── 7. Royal Boxes — Right ───────────────────────────────────────────────────
const royalBoxesRight = {
  id: 'royal-boxes-right',
  name: 'Royal Boxes — Right',
  category: 'premium' as const,
  description: 'Private historic boxes with an intimate stage-left vantage point',
  elevation: 'Box Level — Stage Left',
  color: '#F59E0B',
  rows: [
    {
      id: `${CODE}-ROW-BOX-R1`,
      label: 'BR1',
      seatCount: 4,
      arrangement: 'angled' as const,
      startX: 865,
      startY: 200,
      seats: generateAngledRow({
        venueCode: CODE,
        centerX: 865,
        centerY: 200,
        angleDeg: -24,
        seatCount: 4,
        seatSpacingPx: 22,
        rowLabel: 'BR1',
        category: 'premium',
        basePrice: 220,
        viewDescription: 'Exclusive royal box suite — private stage-left perspective',
        notes: 'Complimentary champagne service included with box reservation',
      }),
    },
    {
      id: `${CODE}-ROW-BOX-R2`,
      label: 'BR2',
      seatCount: 4,
      arrangement: 'angled' as const,
      startX: 875,
      startY: 250,
      seats: generateAngledRow({
        venueCode: CODE,
        centerX: 875,
        centerY: 250,
        angleDeg: -28,
        seatCount: 4,
        seatSpacingPx: 22,
        rowLabel: 'BR2',
        category: 'premium',
        basePrice: 210,
        viewDescription: 'Private lower suite with plush armchairs',
        notes: 'Private coat check and dedicated box attendant',
      }),
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORTED VENUE LAYOUT
// ─────────────────────────────────────────────────────────────────────────────

export const LUMINA_GRAND_OPERA: VenueLayout = {
  id: 'lumina-grand-opera',
  venueName: 'Lumina Grand Opera House',
  hallName: 'Auditorium Magnifique',
  city: 'London',
  country: 'United Kingdom',
  totalCapacity: 388,
  architectureStyle: 'Baroque Revival',
  yearBuilt: 1897,
  svgViewBox: { width: 1000, height: 720 },
  stage: {
    widthFt: 60,
    depthFt: 45,
    prosceniumWidthFt: 54,
    stageType: 'proscenium',
  },
  sections: [
    royalVIPOrchestra,
    premiumStalls,
    goldCircle,
    silverMezzanine,
    balcony,
    royalBoxesLeft,
    royalBoxesRight,
  ],
  metadata: {
    hasRoyalBoxes: true,
    hasOrchestralPit: true,
    acousticRating: 'Exceptional',
    accessibilityLevel: 'full',
    bio: 'The Lumina Grand Opera House has been the crown jewel of London\'s West End theatre scene since 1897. Designed in the Baroque Revival style by Sir Edward Ashworth, the auditorium seats patrons across seven finely calibrated acoustic zones with historic gilded plasterwork and velvet furnishings.',
    amenities: ['Champagne Lounge Bar', 'Valet Parking', 'Private Dining Room', 'Cloakroom Service', 'Infrared Hearing Loop'],
    imageUrl: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80',
  },
}
