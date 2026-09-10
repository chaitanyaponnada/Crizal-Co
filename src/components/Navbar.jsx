import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Reels', href: '#creative' },
  { label: 'Businesses', href: '#marketing' },
  { label: 'Moments', href: '#moments' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme, scrolled, mobileOpen, onToggleMobile, onNavigate }) {
  return (
    <motion.header initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className={`fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#home" onClick={onNavigate} className="brand-mark" aria-label="CRIZAL and Co. home"><span className="brand-dot" />CRIZAL <span>&amp; Co.</span></a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {links.map((link) => <a key={link.href} href={link.href} onClick={onNavigate} className="nav-link">{link.label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onToggleTheme} className="icon-button" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</button>
          <a href="#contact" onClick={onNavigate} className="hidden button button-small sm:inline-flex">Start a reel <span aria-hidden="true">↗</span></a>
          <button type="button" onClick={onToggleMobile} className="icon-button lg:hidden" aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}>{mobileOpen ? <CloseIcon /> : <MenuIcon />}</button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen ? <motion.div id="mobile-navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mobile-drawer lg:hidden">
          {links.map((link, index) => <a key={link.href} href={link.href} onClick={onNavigate} className="mobile-link"><span>0{index + 1}</span>{link.label}<b aria-hidden="true">↗</b></a>)}
        </motion.div> : null}
      </AnimatePresence>
    </motion.header>
  );
}
