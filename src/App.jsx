import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProfiles from './components/SocialProfiles';
import BrandIntro from './components/BrandIntro';
import CreativeServices from './components/CreativeServices';
import DigitalMarketing from './components/DigitalMarketing';
import EventCategories from './components/EventCategories';
import Moments from './components/Moments';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('crizal-theme') || 'light');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('crizal-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigate = () => {
    setMobileOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-500">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-[-120px] top-[12%] -z-10 h-[340px] w-[340px] rounded-full bg-[rgba(126,41,59,0.08)] blur-[90px]"
        animate={{ y: [0, -14, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed right-[-80px] top-[22%] -z-10 h-[260px] w-[260px] rounded-full bg-[rgba(200,168,107,0.1)] blur-[90px] dark:bg-[rgba(200,168,107,0.12)]"
        animate={{ y: [0, 14, 0], x: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        scrolled={scrolled}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((value) => !value)}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero onJump={handleNavigate} />
        <SocialProfiles />
        <BrandIntro />
        <CreativeServices />
        <DigitalMarketing />
        <EventCategories />
        <Process />
        <Moments />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-[2px] md:hidden"
            onClick={() => setMobileOpen(false)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
