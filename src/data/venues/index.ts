// ─────────────────────────────────────────────────────────────────────────────
// Venues barrel export & helper functions
// ─────────────────────────────────────────────────────────────────────────────

export { LUMINA_GRAND_OPERA } from './luminaGrandOpera'
export { ROYAL_LYCEUM_THEATRE } from './royalLyceumTheatre'
export { APOLLO_PLAYHOUSE } from './apolloPlayhouse'

import { LUMINA_GRAND_OPERA } from './luminaGrandOpera'
import { ROYAL_LYCEUM_THEATRE } from './royalLyceumTheatre'
import { APOLLO_PLAYHOUSE } from './apolloPlayhouse'
import type { VenueLayout } from '../../types/venue'

/** All bundled venues in display order */
export const ALL_VENUES: VenueLayout[] = [
  LUMINA_GRAND_OPERA,
  ROYAL_LYCEUM_THEATRE,
  APOLLO_PLAYHOUSE,
]

/** Look up a venue by its unique ID */
export function getVenueById(id: string): VenueLayout | undefined {
  return ALL_VENUES.find((v) => v.id === id)
}

/** Look up the appropriate venue layout for a given show */
export function getVenueForShow(show?: { theatreName?: string; venue?: string }): VenueLayout {
  if (!show) return LUMINA_GRAND_OPERA
  const name = ((show.theatreName || '') + ' ' + (show.venue || '')).toLowerCase()
  if (name.includes('lyceum')) return ROYAL_LYCEUM_THEATRE
  if (name.includes('apollo')) return APOLLO_PLAYHOUSE
  return LUMINA_GRAND_OPERA
}
