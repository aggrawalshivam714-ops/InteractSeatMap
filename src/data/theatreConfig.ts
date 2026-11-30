import { Seat, TheatreConfig } from '@/types/theatre'
import { PRICING_TIERS } from './pricingTiers'

export const THEATRE_CONFIG: TheatreConfig = {
  venueName: 'Lumina Grand Opera House',
  hallName: 'Auditorium Magnifique',
  totalCapacity: 340,
  svgViewBox: {
    width: 1000,
    height: 720,
  },
  sections: [
    {
      id: 'orchestra_vip',
      name: 'Royal VIP Orchestra',
      description: 'Exclusive front rows with the most intimate stage acoustic proximity.',
      elevation: 'Ground Level - Prime Front',
      rows: ['A', 'B'],
      defaultTier: 'vip',
    },
    {
      id: 'orchestra_premium',
      name: 'Premium Stalls',
      description: 'Central orchestra stalls with direct line of sight to the proscenium.',
      elevation: 'Ground Level - Central',
      rows: ['C', 'D', 'E'],
      defaultTier: 'premium',
    },
    {
      id: 'orchestra_standard',
      name: 'Standard Stalls',
      description: 'Rear orchestra stalls with full visual expanse of the stage.',
      elevation: 'Ground Level - Rear',
      rows: ['F', 'G'],
      defaultTier: 'standard',
    },
    {
      id: 'royal_boxes',
      name: 'Royal Private Boxes',
      description: 'Historic elevated private suites flanking stage left and right.',
      elevation: 'Tier 1 - Flanking',
      rows: ['BL', 'BR'],
      defaultTier: 'vip',
    },
    {
      id: 'dress_circle',
      name: 'Dress Circle (Mezzanine)',
      description: 'Gently raked elevated tier offering theatrical panoramic perspective.',
      elevation: 'Tier 2 - Elevated',
      rows: ['J', 'K', 'L'],
      defaultTier: 'standard',
    },
    {
      id: 'upper_balcony',
      name: 'Upper Grand Balcony',
      description: 'High vantage point encompassing entire staging and orchestra pit.',
      elevation: 'Tier 3 - Upper Vantage',
      rows: ['M', 'N'],
      defaultTier: 'restricted',
    },
  ],
}

/**
 * Deterministically generates initial seats with realistic curved layout and some pre-reserved seats
 */
export function generateInitialSeats(): Seat[] {
  const seats: Seat[] = []
  const stageCenterX = 500
  const stageCenterY = 50

  // Helper to place curved concentric rows
  const addCurvedRow = (
    sectionId: string,
    sectionName: string,
    row: string,
    count: number,
    radius: number,
    angleSpreadDeg: number,
    tier: 'vip' | 'premium' | 'standard' | 'restricted',
    yOffset = 0
  ) => {
    const halfSpread = angleSpreadDeg / 2
    const step = count > 1 ? angleSpreadDeg / (count - 1) : 0

    for (let i = 0; i < count; i++) {
      const seatNum = i + 1
      const angleDeg = -halfSpread + i * step
      const angleRad = (angleDeg * Math.PI) / 180

      const x = stageCenterX + radius * Math.sin(angleRad)
      const y = stageCenterY + radius * Math.cos(angleRad) + yOffset

      const id = `${row}-${seatNum}`
      
      // Seed some realistic reserved/booked seats
      const isReserved =
        (row === 'B' && (seatNum === 7 || seatNum === 8)) ||
        (row === 'C' && (seatNum === 10 || seatNum === 11 || seatNum === 12)) ||
        (row === 'D' && (seatNum === 5 || seatNum === 6)) ||
        (row === 'J' && (seatNum === 14 || seatNum === 15)) ||
        (row === 'M' && (seatNum === 8 || seatNum === 9))

      // Mark couple of accessible seats in Row F
      const isAccessible = row === 'F' && (seatNum === 1 || seatNum === count)

      seats.push({
        id,
        sectionId,
        sectionName,
        row,
        number: seatNum,
        tier,
        status: isReserved ? 'reserved' : isAccessible ? 'accessible' : 'available',
        price: PRICING_TIERS[tier].price,
        x: Math.round(x),
        y: Math.round(y),
        angle: Math.round(angleDeg),
        isAccessible,
        viewDescription: `${sectionName} • Row ${row}, Seat ${seatNum}`,
      })
    }
  }

  // Orchestra VIP (Rows A, B)
  addCurvedRow('orchestra_vip', 'Royal VIP Orchestra', 'A', 14, 150, 48, 'vip', 0)
  addCurvedRow('orchestra_vip', 'Royal VIP Orchestra', 'B', 16, 178, 52, 'vip', 0)

  // Orchestra Premium (Rows C, D, E)
  addCurvedRow('orchestra_premium', 'Premium Stalls', 'C', 18, 208, 56, 'premium', 0)
  addCurvedRow('orchestra_premium', 'Premium Stalls', 'D', 20, 238, 60, 'premium', 0)
  addCurvedRow('orchestra_premium', 'Premium Stalls', 'E', 22, 268, 64, 'premium', 0)

  // Orchestra Standard (Rows F, G)
  addCurvedRow('orchestra_standard', 'Standard Stalls', 'F', 22, 300, 64, 'standard', 0)
  addCurvedRow('orchestra_standard', 'Standard Stalls', 'G', 22, 330, 64, 'standard', 0)

  // Private Royal Boxes (Left and Right)
  // Left Box
  const leftBoxSeats = [
    { row: 'BL', num: 1, x: 140, y: 170 },
    { row: 'BL', num: 2, x: 170, y: 170 },
    { row: 'BL', num: 3, x: 140, y: 200 },
    { row: 'BL', num: 4, x: 170, y: 200 },
  ]
  leftBoxSeats.forEach((s) => {
    seats.push({
      id: `${s.row}-${s.num}`,
      sectionId: 'royal_boxes',
      sectionName: 'Royal Box Stage Left',
      row: s.row,
      number: s.num,
      tier: 'vip',
      status: 'available',
      price: PRICING_TIERS.vip.price + 25, // private box surcharge
      x: s.x,
      y: s.y,
      angle: 25,
      viewDescription: 'Royal Private Box Left (Exclusive)',
    })
  })

  // Right Box
  const rightBoxSeats = [
    { row: 'BR', num: 1, x: 830, y: 170 },
    { row: 'BR', num: 2, x: 860, y: 170 },
    { row: 'BR', num: 3, x: 830, y: 200 },
    { row: 'BR', num: 4, x: 860, y: 200 },
  ]
  rightBoxSeats.forEach((s) => {
    seats.push({
      id: `${s.row}-${s.num}`,
      sectionId: 'royal_boxes',
      sectionName: 'Royal Box Stage Right',
      row: s.row,
      number: s.num,
      tier: 'vip',
      status: 'available',
      price: PRICING_TIERS.vip.price + 25,
      x: s.x,
      y: s.y,
      angle: -25,
      viewDescription: 'Royal Private Box Right (Exclusive)',
    })
  })

  // Dress Circle / Mezzanine (Rows J, K, L) - with aisle gap
  addCurvedRow('dress_circle', 'Dress Circle (Mezzanine)', 'J', 24, 385, 68, 'premium', 10)
  addCurvedRow('dress_circle', 'Dress Circle (Mezzanine)', 'K', 26, 415, 70, 'standard', 10)
  addCurvedRow('dress_circle', 'Dress Circle (Mezzanine)', 'L', 26, 445, 70, 'standard', 10)

  // Upper Balcony (Rows M, N)
  addCurvedRow('upper_balcony', 'Upper Grand Balcony', 'M', 28, 500, 72, 'restricted', 20)
  addCurvedRow('upper_balcony', 'Upper Grand Balcony', 'N', 30, 530, 74, 'restricted', 20)

  return seats
}
