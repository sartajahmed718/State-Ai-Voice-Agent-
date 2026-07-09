'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { TrustedBy } from '@/components/trusted-by';
import { Problems } from '@/components/problems';
import { Features } from '@/components/features';
import { HowItWorks } from '@/components/how-it-works';
import { DashboardPreview } from '@/components/dashboard-preview';
import { Integrations } from '@/components/integrations';
import { Testimonials } from '@/components/testimonials';
import { Pricing } from '@/components/pricing';
import { FAQ } from '@/components/faq';
import { CTABanner } from '@/components/cta-banner';
import { Footer } from '@/components/footer';
import { BookingModal } from '@/components/booking-modal';
import { AnimatePresence } from 'framer-motion';

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-white text-[#0A0A0A] font-sans antialiased overflow-x-hidden">
      {/* Dynamic Navbar */}
      <Navbar onBookDemo={handleOpenBooking} />

      <main>
        {/* Hero Header & Simulator */}
        <Hero onBookDemo={handleOpenBooking} />

        {/* Logo Carousel */}
        <TrustedBy />

        {/* Problems Card Grid */}
        <Problems />

        {/* Features Capabilities Grid */}
        <Features />

        {/* Data Pipeline timeline */}
        <HowItWorks />

        {/* Operating Command Live Dashboard */}
        <DashboardPreview />

        {/* Integrations Stack Grid */}
        <Integrations />

        {/* Real Estate Client Testimonials */}
        <Testimonials />

        {/* Custom Pricing Plans */}
        <Pricing onBookDemo={handleOpenBooking} />

        {/* Accordion FAQ Grid */}
        <FAQ />

        {/* Final CTA Capture Panel */}
        <CTABanner onBookDemo={handleOpenBooking} />
      </main>

      {/* Minimal Directory Footer */}
      <Footer />

      {/* Shared Booking Scheduler Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal 
            isOpen={isBookingOpen} 
            onClose={handleCloseBooking} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
