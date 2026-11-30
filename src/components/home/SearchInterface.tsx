import React from 'react'
import { Search, X, ArrowUpDown } from 'lucide-react'

export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'rating'

interface SearchInterfaceProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
  totalResults: number
  hasActiveFilters: boolean
  onResetFilters: () => void
}

export const SearchInterface: React.FC<SearchInterfaceProps> = ({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalResults,
  hasActiveFilters,
  onResetFilters,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl border border-neutral-800/80 bg-neutral-900/60 p-3 backdrop-blur-xl">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title, theatre, or genre (e.g. Phantom, Shakespeare, Zimmer)..."
          className="w-full rounded-xl border border-neutral-800 bg-neutral-950/70 pl-10 pr-9 py-2.5 text-xs text-neutral-100 placeholder-neutral-500 focus:border-amber-500/60 focus:outline-none focus:ring-1 focus:ring-amber-500/40 transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-neutral-400 hover:text-white"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Sort Selector & Reset */}
      <div className="flex items-center gap-2.5 justify-between sm:justify-end">
        <div className="flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-950/70 px-3 py-2 text-xs text-neutral-300">
          <ArrowUpDown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="text-neutral-400 text-[11px] hidden md:inline">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="bg-transparent text-xs text-neutral-200 focus:outline-none cursor-pointer pr-1"
          >
            <option value="recommended" className="bg-neutral-900 text-neutral-100">Recommended</option>
            <option value="price-asc" className="bg-neutral-900 text-neutral-100">Price: Low to High</option>
            <option value="price-desc" className="bg-neutral-900 text-neutral-100">Price: High to Low</option>
            <option value="rating" className="bg-neutral-900 text-neutral-100">Highest Rated</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="rounded-xl border border-neutral-800 bg-neutral-850 px-3 py-2 text-xs text-neutral-400 hover:text-amber-300 hover:border-amber-500/30 transition-colors whitespace-nowrap"
          >
            Reset
          </button>
        )}

        <div className="hidden lg:flex items-center gap-1 text-[11px] text-neutral-400 px-1 font-mono">
          <span>{totalResults}</span>
          <span>{totalResults === 1 ? 'event' : 'events'}</span>
        </div>
      </div>
    </div>
  )
}
