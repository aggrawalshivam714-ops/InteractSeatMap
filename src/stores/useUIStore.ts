import { create } from 'zustand'
import { Seat, SeatTier } from '@/types/theatre'

interface UIState {
  zoomLevel: number
  tierFilter: SeatTier | 'all'
  hoveredSeat: Seat | null
  isMobileDrawerOpen: boolean
  activeModal: 'terms' | 'seat-guide' | null
  searchQuery: string

  // Actions
  setZoomLevel: (zoom: number) => void
  zoomIn: () => void
  zoomOut: () => void
  resetZoom: () => void
  setTierFilter: (tier: SeatTier | 'all') => void
  setHoveredSeat: (seat: Seat | null) => void
  toggleMobileDrawer: () => void
  setMobileDrawerOpen: (open: boolean) => void
  setActiveModal: (modal: 'terms' | 'seat-guide' | null) => void
  setSearchQuery: (query: string) => void
}

export const useUIStore = create<UIState>((set) => ({
  zoomLevel: 1.0,
  tierFilter: 'all',
  hoveredSeat: null,
  isMobileDrawerOpen: false,
  activeModal: null,
  searchQuery: '',

  setZoomLevel: (zoom: number) => set({ zoomLevel: Math.max(0.75, Math.min(zoom, 1.6)) }),
  zoomIn: () => set((state) => ({ zoomLevel: Math.min(state.zoomLevel + 0.15, 1.6) })),
  zoomOut: () => set((state) => ({ zoomLevel: Math.max(state.zoomLevel - 0.15, 0.75) })),
  resetZoom: () => set({ zoomLevel: 1.0 }),

  setTierFilter: (tier: SeatTier | 'all') => set({ tierFilter: tier }),
  setHoveredSeat: (seat: Seat | null) => set({ hoveredSeat: seat }),
  toggleMobileDrawer: () => set((state) => ({ isMobileDrawerOpen: !state.isMobileDrawerOpen })),
  setMobileDrawerOpen: (open: boolean) => set({ isMobileDrawerOpen: open }),
  setActiveModal: (modal: 'terms' | 'seat-guide' | null) => set({ activeModal: modal }),
  setSearchQuery: (query: string) => set({ searchQuery: query }),
}))
