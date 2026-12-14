import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { GallerySection } from './components/GallerySection';
import { FamilyMessageSection } from './components/FamilyMessageSection';
import { EventsSection } from './components/EventsSection';
import { VenueSection } from './components/VenueSection';
import { FooterSection } from './components/FooterSection';

const Reveal: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
  >
    {children}
  </motion.div>
);

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    /* Full-viewport crimson Banarasi silk backdrop on tablet & desktop screens */
    <div className="min-h-[100dvh] w-full desktop-ceremonial-backdrop flex justify-center">
      {/* Subtle full-height gold margin accents visible on wide desktop screens */}
      <div
        aria-hidden="true"
        className="hidden lg:block fixed inset-y-0 left-6 w-16 pointer-events-none border-l border-[#E0AE49]/22"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block fixed inset-y-0 right-6 w-16 pointer-events-none border-r border-[#E0AE49]/22"
      />

      {/* Centered Mobile-Priority Portrait Column sized to fit 9:16 cards cleanly edge-to-edge height-wise (overflow-x-clip preserves position: sticky) */}
      <div className="relative w-full max-w-[min(450px,56.25dvh)] min-h-[100dvh] parchment-canvas text-[#3A1711] flex flex-col sm:border-x sm:border-[#E0AE49]/50 sm:shadow-[0_0_80px_rgba(18,3,3,0.75)] overflow-x-clip">
        <main className="relative flex-1">
          {/* PART 1: STICKY FULL EDGE-TO-EDGE HEIGHT & WIDTH HERO SECTION */}
          <HeroSection />

          {/* SLIDING OVERLAY SHEET: Scrolls up smoothly OVER the pinned full-screen hero section */}
          <div className="relative z-20 parchment-canvas rounded-t-2xl overflow-hidden border-t border-[#C48A26]/70 shadow-[0_-18px_42px_rgba(45,10,8,0.34)]">
            {/* PART 2: SAVE THE DATE — 9:16 ORNATE PARCHMENT CALENDAR & COUNTDOWN */}
            <SaveTheDateSection />

            {/* PART 3: GLIMPSES OF TOGETHERNESS — 3-CARD PEEKING CAROUSEL */}
            <GallerySection />

            {/* PART 4: FAMILY INVITATION MESSAGE & DRESS CODE */}
            <FamilyMessageSection />

            {/* PART 5: ORDER OF EVENTS — 3-DAY DAY-WISE CEREMONIAL SCHEDULE */}
            <EventsSection />

            {/* PART 6: THE VENUE, LOCATION CARD & FAMILY CONTACT NUMBERS */}
            <VenueSection />

            {/* PART 7: CLOSING ARTWORK, SIGNATURE & BACK TO TOP FOOTER */}
            <FooterSection />
          </div>
        </main>
      </div>
    </div>
  );
}
