import React from 'react';

const links = [{ label: 'Home', href: '#home' }, { label: 'Events', href: '#events' }, { label: 'Services', href: '#creative' }, { label: 'Moments', href: '#moments' }, { label: 'Contact', href: '#contact' }];

export default function Footer({ onNavigate }) {
  return <footer className="footer"><div className="section-container"><div className="footer-top"><div><a href="#home" onClick={onNavigate} className="brand-mark brand-mark-footer"><span className="brand-dot" />CRIZAL <span>&amp; Co.</span></a><p className="mt-5 max-w-xs text-sm leading-6 text-white/50">Event reels. Short-form stories.</p></div><nav className="footer-links" aria-label="Footer navigation">{links.map((link) => <a key={link.href} href={link.href} onClick={onNavigate}>{link.label}</a>)}</nav></div><div className="footer-bottom"><span>Your event. Your footage. Your reel.</span><span>© {new Date().getFullYear()} CRIZAL &amp; Co.</span></div></div></footer>;
}
