import React from 'react';
import { motion } from 'framer-motion';

export default function BrandIntro() {
  return (
    <section className="section-shell bg-[var(--paper)]">
      <div className="section-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
        <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }} className="eyebrow">The CRIZAL &amp; Co. approach</motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
          <h2 className="display-heading max-w-4xl">Your moment, cut into a story<span className="text-[var(--wine)]">.</span></h2>
          <p className="body-copy mt-6 max-w-2xl">Whether it is an invitation, an event, a personal brand or a local business, we shape your idea into reels people notice, remember and share.</p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
            <span className="border-l-2 border-[var(--gold)] pl-3">Create</span>
            <span className="border-l-2 border-[var(--gold)] pl-3">Promote</span>
            <span className="border-l-2 border-[var(--gold)] pl-3">Grow</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
