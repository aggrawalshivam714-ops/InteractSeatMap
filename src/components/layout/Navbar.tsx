import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Clock, Menu, X, Armchair, ChevronRight, Search } from 'lucide-react'
import { useBookingStore } from '@/stores/useBookingStore'
import { useCountdownTimer } from '@/hooks/useCountdownTimer'
import { formatCurrency } from '@/utilities/formatters'

export const Navbar: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const holdExpiresAt = useBookingStore((state) => state.holdExpiresAt)
  const clearSelectedSeats = useBookingStore((state) => state.clearSelectedSeats)
  const getPriceBreakdown = useBookingStore((state) => state.getPriceBreakdown)

  const { formattedTime, isExpired, isWarning } = useCountdownTimer(
    holdExpiresAt,
    () => clearSelectedSeats()
  )

  const { total, seatCount } = getPriceBreakdown()

  const navLinks = [
    { label: 'Productions', path: '/', hash: '#events' },
    { label: 'Featured', path: '/', hash: '#featured' },
    { label: 'Venues', path: '/', hash: '#venues' },
    { label: 'Interactive Seating', path: '/seating' },
  ]

  const handleNavClick = (path: string, hash?: string) => {
    setMobileMenuOpen(false)
    if (hash && location.pathname === '/') {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    navigate(path)
  }

  const handleSearchTrigger = () => {
    if (location.pathname !== '/') {
      navigate('/#events')
    } else {
      const el = document.querySelector('#events')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-800/80 bg-neutral-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        {/* Brand Identity */}
        <Link to="/" className="flex items-center gap-3 group select-none">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-neutral-950 shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-neutral-950" />
            <div className="absolute inset-0 rounded-xl border border-amber-300/40" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif-theatre text-xl font-bold tracking-wider text-neutral-100 group-hover:text-amber-300 transition-colors">
                LUMINA
              </span>
              <span className="text-[10px] uppercase tracking-widest text-amber-400 font-semibold px-1.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
                Grand
              </span>
            </div>
            <p className="text-[10px] tracking-widest uppercase text-neutral-400">
              Theatre & Opera House
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-neutral-900/60 p-1.5 rounded-full border border-neutral-800/80">
          {navLinks.map((link) => {
            const isExactPage = location.pathname === link.path && !link.hash
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link.path, link.hash)}
                className={`relative px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-all rounded-full cursor-pointer ${
                  isExactPage
                    ? 'text-neutral-950 font-bold'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-800/50'
                }`}
              >
                {isExactPage && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-amber-400 shadow-md shadow-amber-500/20"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Right Section: Search shortcut, Hold Timer, Cart Summary */}
        <div className="flex items-center gap-3">
          {/* Quick Search Button */}
          <button
            type="button"
            onClick={handleSearchTrigger}
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border border-neutral-800 bg-neutral-900/80 text-xs text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors cursor-pointer"
            title="Search Productions"
          >
            <Search className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden lg:inline text-[11px]">Search shows...</span>
          </button>

          {/* Reservation Countdown timer badge if seats held */}
          {seatCount > 0 && holdExpiresAt && !isExpired && (
            <div
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-medium backdrop-blur-md transition-colors ${
                isWarning
                  ? 'border-rose-500/40 bg-rose-950/30 text-rose-300 animate-pulse'
                  : 'border-amber-500/30 bg-amber-950/20 text-amber-300'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Held: {formattedTime}</span>
            </div>
          )}

          {/* Cart / Selected Seats Button */}
          <Link
            to={seatCount > 0 ? '/checkout' : '/seating'}
            className="group relative flex items-center gap-2.5 rounded-xl border border-amber-500/30 bg-neutral-900/90 px-3.5 py-2 shadow-lg hover:border-amber-400/50 hover:bg-neutral-850 transition-all"
          >
            <div className="relative">
              <Armchair className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              {seatCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-neutral-950 shadow">
                  {seatCount}
                </span>
              )}
            </div>
            <div className="text-left text-xs">
              <div className="text-[10px] uppercase tracking-wider text-neutral-400">
                {seatCount === 0 ? 'No Seats' : `${seatCount} Selected`}
              </div>
              <div className="font-semibold text-amber-200">
                {seatCount === 0 ? 'View Seating' : formatCurrency(total)}
              </div>
            </div>
          </Link>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-neutral-800 bg-neutral-950/95 px-6 py-4 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link.path, link.hash)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-left text-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-neutral-500" />
                </button>
              ))}

              {seatCount > 0 && (
                <div className="mt-3 pt-3 border-t border-neutral-800 flex items-center justify-between">
                  <div className="text-xs text-neutral-400">
                    {seatCount} seats held • {formatCurrency(total)}
                  </div>
                  <Link
                    to="/checkout"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-neutral-950 text-xs font-bold"
                  >
                    Checkout
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
