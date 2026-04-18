import React from 'react';
import { motion } from 'framer-motion';
import { MenuIcon, MoonIcon, SunIcon } from './Icons';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme, scrolled, introActive, mobileOpen, onToggleMobile, onNavigate }) {
  const bottomMode = introActive;

  return (
    <motion.header
      initial={{ y: 20, opacity: 0 }}
      animate={
        bottomMode
          ? { y: 0, opacity: 1, left: '50%', right: 'auto', top: 'auto', bottom: 24, width: 'min(920px, calc(100vw - 32px))', x: '-50%' }
          : { y: 0, opacity: 1, left: 0, right: 0, top: 16, bottom: 'auto', width: '100%', x: 0 }
      }
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className={`fixed z-50 px-4 sm:px-6 lg:px-8 ${bottomMode ? '' : ''}`}
    >
      <div
        className={`glass-panel relative mx-auto flex items-center justify-between transition-all duration-500 sm:px-5 ${
          bottomMode
            ? 'max-w-2xl rounded-full border border-white/20 bg-white/8 px-4 sm:px-8 md:px-10 py-2.5 sm:py-4 shadow-[0_20px_50px_rgba(2,6,23,0.32)] backdrop-blur-2xl dark:border-white/15 dark:bg-slate-900/50 dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
            : `max-w-7xl justify-between px-4 py-3 rounded-[22px] border border-slate-200/50 bg-white/40 dark:bg-slate-950/50 dark:border-white/5 ${scrolled ? 'shadow-[0_14px_36px_rgba(15,23,42,0.12)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.4)]' : ''}`
        }`}
      >
        <a
          href="#home"
          onClick={onNavigate}
          className="inline-flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-slate-900 dark:text-slate-50 hover:opacity-75 transition-opacity"
        >
          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[linear-gradient(135deg,var(--accent),rgba(59,130,246,0.85))] shadow-[0_0_0_4px_var(--accent-soft)] sm:shadow-[0_0_0_6px_var(--accent-soft)]" />
          <span>CRIZAL &amp; Co.</span>
        </a>

        <nav className={`hidden items-center ${bottomMode ? 'md:flex gap-2 md:gap-3 justify-center text-sm' : 'md:flex gap-6 md:gap-8 text-sm'}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className={`font-medium transition-all duration-200 ${
                bottomMode 
                  ? 'px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50 rounded-lg hover:bg-white/20 dark:hover:bg-white/10' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:-translate-y-0.5'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className="glass-panel inline-flex h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11 items-center justify-center rounded-full text-slate-900 transition-all duration-200 hover:scale-110 hover:bg-white/30 dark:text-slate-100 dark:hover:bg-white/15 border border-white/20 dark:border-white/10 bg-white/10 dark:bg-slate-900/30"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            onClick={onToggleMobile}
            className="glass-panel inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-slate-950 transition-all duration-200 hover:scale-110 hover:bg-white/30 md:hidden dark:text-slate-100 dark:hover:bg-white/15 border border-white/20 dark:border-white/10 bg-white/10 dark:bg-slate-900/30"
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="mx-auto mt-3 max-w-7xl rounded-[18px] border border-slate-200/60 bg-white/80 p-3 shadow-soft backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/80 md:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={onNavigate}
                className="rounded-2xl px-4 py-3 text-sm font-normal text-slate-700 transition hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}
