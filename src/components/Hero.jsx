import React from 'react';
import { motion } from 'framer-motion';

export default function Hero({ onJump }) {
  return (
    <section id="home" className="hero-section">
      <img className="hero-image" src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=2200&q=90" alt="Creative event lights and atmosphere" />
      <div className="hero-overlay" />
      <div className="section-container hero-content hero-content-centered">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} className="hero-center-copy">
          <motion.div initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }} className="hero-brand-kicker">Event reels · Brand reels · Social media</motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.84, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.22 }} className="hero-brand">CRIZAL <span>&amp; Co.</span></motion.div>
          <motion.h1 initial={{ opacity: 0, y: -22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: 'easeOut', delay: 0.48 }} className="hero-title">Every moment deserves a reel worth <em>sharing.</em></motion.h1>
          <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut', delay: 0.62 }} className="hero-copy">Invitation reels for every event, promotional reels for people and brands, and social media handling for businesses that want to be seen.</motion.p>
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut', delay: 0.78 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" onClick={onJump} className="button button-light">Promote my event or business <span aria-hidden="true">↗</span></a>
            <a href="#creative" onClick={onJump} className="button button-ghost-light">See reel services <span aria-hidden="true">↓</span></a>
          </motion.div>
        </motion.div>
        <div className="hero-note"><span className="hero-note-line" />మీ కథ. మా రీల్. Your story, our reel.</div>
      </div>
    </section>
  );
}
