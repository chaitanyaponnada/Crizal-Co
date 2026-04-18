import React from 'react';
import { motion } from 'framer-motion';

export default function IntroSplash({ introStyle }) {
  return (
    <section
      aria-label="CRIZAL & Co. intro splash"
      className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-stone-50 px-4 pb-16 dark:from-slate-950 dark:via-slate-900 dark:to-stone-950 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24"
      style={introStyle}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(59,130,246,0.15),transparent_36%),radial-gradient(circle_at_85%_24%,rgba(79,70,229,0.12),transparent_34%),radial-gradient(circle_at_50%_85%,rgba(14,165,233,0.08),transparent_32%)] dark:bg-[radial-gradient(circle_at_15%_18%,rgba(59,130,246,0.22),transparent_36%),radial-gradient(circle_at_85%_24%,rgba(79,70,229,0.2),transparent_34%),radial-gradient(circle_at_50%_85%,rgba(14,165,233,0.12),transparent_32%)]" />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-12 h-[360px] w-[360px] rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-500/30"
        animate={{ x: [0, 38, 0], y: [0, -24, 0] }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-40px] top-20 h-[320px] w-[320px] rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/25"
        animate={{ x: [0, -32, 0], y: [0, 26, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-60px] left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/20"
        animate={{ x: [0, 28, 0], y: [0, -18, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-soft-light dark:opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.35) 0.7px, transparent 0.8px), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.3) 0.7px, transparent 0.8px)',
          backgroundSize: '4px 4px, 5px 5px',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-white/55 to-white dark:via-slate-950/45 dark:to-slate-950"
      />

      <div className="relative z-10 flex w-full flex-col items-center gap-6 sm:gap-10 text-center px-4 sm:px-0">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.4 }}
          animate={{
            opacity: 1,
            y: 0,
            filter: ['drop-shadow(0 0 24px rgba(59,130,246,0.15))', 'drop-shadow(0 0 36px rgba(59,130,246,0.22))', 'drop-shadow(0 0 24px rgba(59,130,246,0.15))'],
          }}
          className="w-full bg-gradient-to-r from-slate-900 via-blue-600 to-slate-900 bg-clip-text text-[clamp(3rem,10vw,14rem)] font-black leading-none tracking-tighter text-transparent dark:from-slate-100 dark:via-blue-300 dark:to-slate-100"
        >
          CRIZAL &amp; Co.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, ease: 'easeOut', delay: 0.58 }}
          className="max-w-md text-xs sm:text-sm font-medium uppercase tracking-[0.2em] sm:tracking-[0.34em] text-slate-600 dark:text-blue-100/70 px-4"
        >
          Minimal. Premium. Fast.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.82, ease: 'easeOut', delay: 0.72 }}
          className="mt-2 sm:mt-3 flex flex-col items-center gap-2 sm:gap-3 text-slate-600 dark:text-blue-100/70"
        >
          <div className="text-[0.65rem] sm:text-xs font-medium uppercase tracking-[0.2em] sm:tracking-[0.28em]">Scroll</div>
          <motion.div
            animate={{ y: [0, 9, 0], opacity: [0.7, 1, 0.7], boxShadow: ['0 0 0 rgba(59,130,246,0.08)', '0 0 28px rgba(59,130,246,0.18)', '0 0 0 rgba(59,130,246,0.08)'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-slate-400 bg-slate-200/50 text-lg sm:text-2xl text-slate-700 shadow-[0_12px_30px_rgba(0,0,0,0.08)] backdrop-blur-lg dark:border-white/20 dark:bg-white/10 dark:text-blue-100 dark:shadow-[0_12px_30px_rgba(2,6,23,0.35)]"
          >
            ↓
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
