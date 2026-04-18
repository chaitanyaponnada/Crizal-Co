import React from 'react';
import { motion } from 'framer-motion';
import { LightningIcon } from './Icons';

export default function Hero({ onJump }) {
  return (
    <section id="home" className="section-shell-hero relative -mt-16 overflow-hidden sm:-mt-20 lg:-mt-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(10,31,68,0.08),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.08),transparent_28%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.1),transparent_28%)]" />

      <div className="section-container grid min-h-[calc(100vh-7rem)] gap-8 items-center sm:gap-12 lg:min-h-[calc(100vh-9rem)] md:grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl pt-12 sm:pt-16 md:pt-20 lg:pt-0"
        >
          <div className="section-label">Premium Cloud Studio</div>

          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[0.7rem] sm:text-[0.8rem] font-normal tracking-[0.08em] text-[var(--accent)] shadow-[0_10px_24px_rgba(59,130,246,0.14)]">
            <LightningIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">24-Hour Website Delivery Available</span>
            <span className="sm:hidden">24-Hour Delivery</span>
          </div>

          <h1 className="mt-6 max-w-[8.6ch] text-[clamp(2rem,6vw,6.9rem)] font-light leading-[0.95] tracking-[-0.06em] text-slate-950 text-balance dark:text-slate-100">
            Build Faster. Launch Smarter.
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-500 dark:text-slate-400">
            We build modern websites and manage your content so your business grows faster.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <a href="#contact" onClick={onJump} className="premium-button premium-button-primary glow-ring">
              Get Started
            </a>
            <a href="#services" onClick={onJump} className="premium-button premium-button-secondary">
              View Services
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.12 }}
          className="relative pb-8 sm:pb-0"
        >
          <div className="absolute inset-0 rounded-[24px] sm:rounded-[28px] bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_60%)] blur-3xl animate-[pulse_5s_ease-in-out_infinite]" />
          <div className="glass-panel relative rounded-[24px] sm:rounded-[28px] p-4 sm:p-5 md:p-6">
            <div className="grid gap-3 sm:gap-4 rounded-[20px] sm:rounded-[22px] border border-white/40 bg-white/50 p-3 sm:p-4 md:p-6 dark:border-white/10 dark:bg-white/5">
              {[
                ['Delivery Focus', 'Speed, clarity, trust', '01'],
                ['Core Strength', 'Web + content execution', '02'],
                ['Fast Service', '24-hour website delivery', '03'],
              ].map(([label, value, index]) => (
                <div
                  key={label}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-[16px] sm:rounded-[18px] border border-white/40 bg-white/70 px-3 sm:px-4 py-3 sm:py-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/50 gap-2 sm:gap-0"
                >
                  <div>
                    <div className="text-[0.7rem] sm:text-[0.8rem] font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      {label}
                    </div>
                    <div className="mt-1 text-lg sm:text-xl font-light tracking-[-0.04em] text-slate-950 dark:text-slate-100">
                      {value}
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-normal tracking-[0.16em] text-slate-400 dark:text-slate-500">{index}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
