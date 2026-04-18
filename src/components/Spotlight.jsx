import React from 'react';
import { motion } from 'framer-motion';
import { LightningIcon } from './Icons';

export default function Spotlight() {
  return (
    <section className="section-shell-compact">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] border border-blue-500/20 bg-[linear-gradient(160deg,rgba(59,130,246,0.18),rgba(255,255,255,0.5)_35%,rgba(255,255,255,0.12))] p-5 sm:p-8 shadow-[0_24px_50px_rgba(59,130,246,0.16)] dark:bg-[linear-gradient(160deg,rgba(59,130,246,0.24),rgba(15,23,42,0.72)_35%,rgba(15,23,42,0.44))]"
        >
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.38),transparent_65%)] blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.5, 0.95, 0.5] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-8 bottom-0 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.2),transparent_65%)] blur-3xl"
          />

          <div className="relative max-w-3xl">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-blue-500/20 bg-white/60 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[0.67rem] sm:text-[0.78rem] font-medium uppercase tracking-[0.22em] text-[var(--accent)] backdrop-blur-xl dark:bg-slate-950/40">
              <LightningIcon className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Fast delivery highlight</span>
              <span className="sm:hidden">Fast delivery</span>
            </div>
            <h2 className="mt-4 sm:mt-5 text-[clamp(1.6rem,4vw,3.4rem)] font-light leading-[1.02] tracking-[-0.05em] text-slate-950 dark:text-slate-100 text-balance">
              Built Fast. Delivered Faster.
            </h2>
            <p className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base leading-7 sm:leading-8 text-slate-500 dark:text-slate-400">
              We deliver high-quality websites within 24 hours — without compromising quality.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
