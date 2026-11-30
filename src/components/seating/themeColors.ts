// ─────────────────────────────────────────────────────────────────────────────
// Seating Map Theme & Color Definitions
// Consistent color tokens for ticket categories and seat statuses.
// ─────────────────────────────────────────────────────────────────────────────

import type { SeatCategory } from '@/types/venue'

export interface CategoryTheme {
  name: string
  label: string
  fillColor: string
  borderColor: string
  glowColor: string
  badgeBg: string
  badgeText: string
  description: string
}

export const CATEGORY_THEMES: Record<SeatCategory, CategoryTheme> = {
  premium: {
    name: 'Premium',
    label: 'Royal & Premium Stalls',
    fillColor: '#F59E0B',    // Amber Gold
    borderColor: '#FCD34D',
    glowColor: 'rgba(245, 158, 11, 0.45)',
    badgeBg: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
    badgeText: 'text-amber-400',
    description: 'Premier front orchestra sightlines with maximum acoustic clarity',
  },
  gold: {
    name: 'Gold',
    label: 'Gold Dress Circle',
    fillColor: '#EAB308',    // Radiant Gold
    borderColor: '#FEF08A',
    glowColor: 'rgba(234, 179, 8, 0.45)',
    badgeBg: 'bg-yellow-500/15 border-yellow-500/30 text-yellow-300',
    badgeText: 'text-yellow-400',
    description: 'Elevated dress circle with panoramic full-stage perspective',
  },
  silver: {
    name: 'Silver',
    label: 'Silver Upper Circle',
    fillColor: '#94A3B8',    // Platinum / Cool Slate
    borderColor: '#CBD5E1',
    glowColor: 'rgba(148, 163, 184, 0.35)',
    badgeBg: 'bg-slate-500/15 border-slate-500/30 text-slate-300',
    badgeText: 'text-slate-300',
    description: 'Upper mezzanine with complete theatrical overview',
  },
  balcony: {
    name: 'Balcony',
    label: 'Upper Grand Balcony',
    fillColor: '#38BDF8',    // Vivid Sky Cyan
    borderColor: '#7DD3FC',
    glowColor: 'rgba(56, 189, 248, 0.45)',
    badgeBg: 'bg-sky-500/15 border-sky-500/30 text-sky-300',
    badgeText: 'text-sky-400',
    description: 'Grand historic upper gallery with dramatic overhead sightlines',
  },
}

export interface StatusTheme {
  label: string
  fillColor: string
  strokeColor: string
  textColor: string
  badgeClass: string
}

export const STATUS_THEMES = {
  available: {
    label: 'Available',
    fillColor: 'currentColor',
    strokeColor: 'currentColor',
    textColor: 'text-emerald-400',
    badgeClass: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
  },
  selected: {
    label: 'Selected',
    fillColor: '#FBBF24',
    strokeColor: '#FFFFFF',
    textColor: 'text-amber-300',
    badgeClass: 'bg-amber-400 text-neutral-950 font-bold',
  },
  held: {
    label: 'Temporarily Held',
    fillColor: '#FB923C',
    strokeColor: '#FDBA74',
    textColor: 'text-orange-400',
    badgeClass: 'bg-orange-500/20 border-orange-500/40 text-orange-300',
  },
  unavailable: {
    label: 'Unavailable',
    fillColor: '#1F2430',
    strokeColor: '#333D52',
    textColor: 'text-neutral-500',
    badgeClass: 'bg-neutral-800 text-neutral-400 border-neutral-700',
  },
  accessible: {
    label: 'Accessible',
    fillColor: '#06B6D4',
    strokeColor: '#67E8F9',
    textColor: 'text-cyan-300',
    badgeClass: 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300',
  },
}
