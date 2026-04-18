import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import IntroSplash from './components/IntroSplash';
import Hero from './components/Hero';
import Services from './components/Services';
import Spotlight from './components/Spotlight';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Results from './components/Results';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('crizal-theme') || 'light');
  const [scrolled, setScrolled] = useState(false);
  const [introProgress, setIntroProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const introActive = introProgress < 0.98;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('crizal-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, scrollY / viewportHeight));

      setScrolled(scrollY > 12);
      setIntroProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const introStyle = useMemo(() => {
    const fade = Math.max(0, 1 - introProgress * 1.15);
    const lift = Math.min(34, introProgress * 34);
    return {
      opacity: fade,
      transform: `translate3d(0, ${lift}px, 0)`,
    };
  }, [introProgress]);

  const handleToggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigate = () => {
    setMobileOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(10,31,68,0.06),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.06),transparent_24%)] text-slate-950 transition-colors duration-500 dark:bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.11),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.08),transparent_24%),linear-gradient(180deg,#0b0f19_0%,#101826_100%)] dark:text-slate-100">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-[-80px] top-[12%] -z-10 h-[340px] w-[340px] rounded-full bg-[rgba(59,130,246,0.08)] blur-[70px]"
        animate={{ y: [0, -14, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed right-[-40px] top-[22%] -z-10 h-[260px] w-[260px] rounded-full bg-[rgba(10,31,68,0.08)] blur-[70px] dark:bg-[rgba(59,130,246,0.12)]"
        animate={{ y: [0, 14, 0], x: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        scrolled={scrolled}
        introActive={introActive}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((value) => !value)}
        onNavigate={handleNavigate}
      />

      <main>
        <IntroSplash introStyle={introStyle} />
        <Hero onJump={handleNavigate} />
        <Services />
        <Spotlight />
        <WhyChooseUs />
        <Process />
        <Results />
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
