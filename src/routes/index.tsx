import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HomePage } from '@/pages/HomePage'
import { EventDetailsPage } from '@/pages/EventDetailsPage'
import { SeatingPage } from '@/pages/SeatingPage'
import { CheckoutPage } from '@/pages/CheckoutPage'
import { ConfirmationPage } from '@/pages/ConfirmationPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export const AppRoutes: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[#090A0F] text-neutral-100 selection:bg-amber-500/20 selection:text-amber-300">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events/:id" element={<EventDetailsPage />} />
          <Route path="/shows/:id" element={<EventDetailsPage />} />
          <Route path="/seating" element={<SeatingPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
