export type SeatTier = 'vip' | 'premium' | 'standard' | 'restricted'

export type SeatStatus = 'available' | 'selected' | 'reserved' | 'held' | 'accessible'

export interface Seat {
  id: string
  sectionId: string
  sectionName: string
  row: string
  number: number
  tier: SeatTier
  status: SeatStatus
  price: number
  x: number
  y: number
  angle?: number
  isAccessible?: boolean
  isDimmed?: boolean
  viewDescription?: string
}

export interface TierInfo {
  tier: SeatTier
  name: string
  price: number
  badgeColor: string
  glowColor: string
  fillColor: string
  borderColor: string
  description: string
  perks: string[]
}

export interface Section {
  id: string
  name: string
  description: string
  elevation: string
  rows: string[]
  defaultTier: SeatTier
}

export interface TheatreConfig {
  venueName: string
  hallName: string
  totalCapacity: number
  svgViewBox: {
    width: number
    height: number
  }
  sections: Section[]
}
