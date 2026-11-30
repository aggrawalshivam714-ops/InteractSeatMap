import React, { useState } from 'react'
import { Sparkles, ShieldCheck, CreditCard, Clock, Phone, MapPin, Mail, CheckCircle2 } from 'lucide-react'

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim() && email.includes('@')) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 4000)
    }
  }

  return (
    <footer className="w-full border-t border-neutral-800/80 bg-neutral-950 text-neutral-400">
      {/* Trust Badges Strip */}
      <div className="border-b border-neutral-850 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-neutral-200">100% Official Tickets</h4>
                <p className="text-xs text-neutral-400">Guaranteed authentic seats direct from the box office.</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-neutral-200">Instant Digital Delivery</h4>
                <p className="text-xs text-neutral-400">Immediate e-ticket & QR barcode sent to your wallet.</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-neutral-200">10-Minute Cart Hold</h4>
                <p className="text-xs text-neutral-400">Your chosen seats are reserved while you finalize.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-neutral-950 font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-serif-theatre text-lg font-bold text-neutral-100">
                Lumina Grand
              </span>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400 max-w-sm">
              A premier architectural landmark staging world-renowned musicals, classic drama, and symphonic ballets since 1894.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2 max-w-sm">
              <span className="block text-xs font-semibold text-neutral-200 mb-2">
                Join the Lumina Patron Circle
              </span>
              <p className="text-[11px] text-neutral-400 mb-2.5">
                Receive priority booking windows, cast announcements, and exclusive gala invitations.
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/30 border border-emerald-500/30 p-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Thank you for subscribing to Patron Circle.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="patron@example.com"
                      className="w-full rounded-xl border border-neutral-800 bg-neutral-900/80 pl-9 pr-3 py-2 text-xs text-neutral-200 placeholder-neutral-600 focus:border-amber-500/60 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Productions & Quick Links */}
          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-amber-200 mb-3">
              Repertoire
            </h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#events" className="hover:text-amber-300 transition-colors">Current Productions</a></li>
              <li><a href="#events" className="hover:text-amber-300 transition-colors">Drama & Classics</a></li>
              <li><a href="#events" className="hover:text-amber-300 transition-colors">Musicals & Operas</a></li>
              <li><a href="#events" className="hover:text-amber-300 transition-colors">Symphonic Concerts</a></li>
              <li><a href="/seating" className="hover:text-amber-300 transition-colors">Virtual Seating Chart</a></li>
            </ul>
          </div>

          {/* Venues & Concierge */}
          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-amber-200 mb-3">
              Box Office & Concierge
            </h5>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>420 Lumina Boulevard, Cultural District, West End</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>+1 (800) 586-4621</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Box Office: Mon-Sun 10am - 8pm</span>
              </li>
            </ul>
          </div>

          {/* Patron Policies */}
          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-amber-200 mb-3">
              Patron Services
            </h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#patron" className="hover:text-amber-300 transition-colors">Dress Code & Etiquette</a></li>
              <li><a href="#patron" className="hover:text-amber-300 transition-colors">Exchange & Ticket Policies</a></li>
              <li><a href="#patron" className="hover:text-amber-300 transition-colors">Wheelchair & Hearing Loops</a></li>
              <li><a href="#patron" className="hover:text-amber-300 transition-colors">Royal Box Private Hospitality</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-neutral-850 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>© 2026 Lumina Grand Theatre Foundation. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-neutral-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-neutral-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-neutral-300 cursor-pointer">Security Certifications</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
