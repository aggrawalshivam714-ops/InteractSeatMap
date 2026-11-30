import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SearchX, RotateCcw } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { SHOWS_DATA } from '@/data/showsData'
import { Show, EventCategory } from '@/types/show'
import { useBookingStore } from '@/stores/useBookingStore'
import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedEvents } from '@/components/home/FeaturedEvents'
import { CategoryFilter } from '@/components/home/CategoryFilter'
import { SearchInterface, SortOption } from '@/components/home/SearchInterface'
import { EventCard } from '@/components/home/EventCard'
import { VenuesSection } from '@/components/home/VenuesSection'
import { PatronExperience } from '@/components/home/PatronExperience'
import { Badge } from '@/components/common/Badge'

export const HomePage: React.FC = () => {
  const navigate = useNavigate()
  const setSelectedShow = useBookingStore((state) => state.setSelectedShow)

  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'All'>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('recommended')

  // Marquee premier show for hero
  const marqueeShow = SHOWS_DATA[0]

  // Curated featured shows for spotlight section
  const featuredShows = useMemo(() => {
    return SHOWS_DATA.filter((s) => s.featured)
  }, [])

  // Dynamic count of shows per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: SHOWS_DATA.length,
      Drama: 0,
      Musical: 0,
      Comedy: 0,
      Concert: 0,
      Ballet: 0,
    }

    SHOWS_DATA.forEach((s) => {
      if (counts[s.category] !== undefined) {
        counts[s.category]++
      }
    })

    return counts
  }, [])

  // Filter and sort shows
  const filteredShows = useMemo(() => {
    let result = SHOWS_DATA

    // 1. Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter((s) => s.category === selectedCategory)
    }

    // 2. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.theatreName.toLowerCase().includes(q) ||
          s.genre.toLowerCase().includes(q) ||
          s.director.toLowerCase().includes(q) ||
          s.tagline.toLowerCase().includes(q)
      )
    }

    // 3. Sorting
    return [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.pricingFrom - b.pricingFrom
        case 'price-desc':
          return b.pricingFrom - a.pricingFrom
        case 'rating':
          return b.rating - a.rating
        case 'recommended':
        default:
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
      }
    })
  }, [selectedCategory, searchQuery, sortBy])

  const handleSelectShow = (show: Show) => {
    setSelectedShow(show, true)
    navigate(`/events/${show.id}`)
  }

  const handleScrollToEvents = () => {
    const el = document.querySelector('#events')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleResetFilters = () => {
    setSelectedCategory('All')
    setSearchQuery('')
    setSortBy('recommended')
  }

  const hasActiveFilters = selectedCategory !== 'All' || searchQuery !== '' || sortBy !== 'recommended'

  return (
    <PageContainer withStageGlow={false}>
      {/* 1. Theatre Hero Section */}
      <HeroSection
        featuredShow={marqueeShow}
        onSelectShow={handleSelectShow}
        onExploreClick={handleScrollToEvents}
      />

      {/* 2. Featured Stage Premieres Section */}
      <div id="featured">
        <FeaturedEvents featuredShows={featuredShows} />
      </div>

      {/* 3. Main Repertoire Catalog & Search Interface */}
      <section id="events" className="py-14 border-b border-neutral-800/80">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="gold" size="sm">
                  Full Season Roster
                </Badge>
                <span className="text-xs text-neutral-400 font-medium">
                  {filteredShows.length} {filteredShows.length === 1 ? 'Production' : 'Productions'} Available
                </span>
              </div>
              <h2 className="font-serif-theatre text-2xl sm:text-3xl font-bold text-neutral-100">
                Explore Stage Productions
              </h2>
            </div>
            <p className="text-xs text-neutral-400 max-w-sm">
              Filter by genre, search your preferred theatre, and reserve your seats with real-time floor plan precision.
            </p>
          </div>

          {/* Category Filter Pills (Drama, Musical, Comedy, Concert, etc.) */}
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            categoryCounts={categoryCounts}
          />

          {/* Search Interface & Sorting */}
          <SearchInterface
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalResults={filteredShows.length}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
          />

          {/* Event Cards Grid */}
          <AnimatePresence mode="popLayout">
            {filteredShows.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-4"
              >
                {filteredShows.map((show, idx) => (
                  <EventCard key={show.id} show={show} index={idx} />
                ))}
              </motion.div>
            ) : (
              /* Empty State when search/filter has no match */
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="my-12 rounded-3xl border border-neutral-800 bg-neutral-900/40 p-12 text-center max-w-xl mx-auto space-y-4"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-800/80 text-neutral-400 border border-neutral-700">
                  <SearchX className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="font-serif-theatre text-xl font-bold text-neutral-200">
                  No Productions Found
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  We couldn't find any shows matching your current search criteria.
                  Try searching for another keyword or reset the category filters.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-neutral-800 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-neutral-750 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset All Filters</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. Historic Auditoriums & Venues Showcase */}
      <VenuesSection />

      {/* 5. Patron Hospitality & White-Glove Concierge */}
      <div id="patron">
        <PatronExperience />
      </div>
    </PageContainer>
  )
}
