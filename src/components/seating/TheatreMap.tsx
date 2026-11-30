// ─────────────────────────────────────────────────────────────────────────────
// TheatreMap — Public Facade for the Interactive Theatre Seating Map
// Provides backward compatibility while forwarding all capabilities to TheatreSeatingMap.
// ─────────────────────────────────────────────────────────────────────────────

import React from 'react'
import { TheatreSeatingMap, TheatreSeatingMapProps } from './TheatreSeatingMap'

export type TheatreMapProps = TheatreSeatingMapProps

export const TheatreMap: React.FC<TheatreMapProps> = (props) => {
  return <TheatreSeatingMap {...props} />
}
