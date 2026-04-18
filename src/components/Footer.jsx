import React from 'react';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="section-shell-compact">
      <div className="section-container flex flex-col gap-4 sm:gap-5 border-t border-slate-200/80 pt-4 sm:pt-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-slate-950 dark:text-slate-100">CRIZAL &amp; Co.</div>
          <div className="mt-1 sm:mt-2 text-xs sm:text-sm font-normal text-slate-500 dark:text-slate-400">Cloud. Content. Fast.</div>
        </div>
        <nav className="flex flex-wrap gap-3 sm:gap-5" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={onNavigate}
              className="text-xs sm:text-sm font-normal text-slate-500 transition hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
