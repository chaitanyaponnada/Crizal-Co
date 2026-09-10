import React from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Events", href: "#events" },
  { label: "Services", href: "#creative" },
  { label: "Moments", href: "#moments" },
  { label: "Contact", href: "#contact" },
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer-top">
          <div>
            <a
              href="#home"
              onClick={onNavigate}
              className="brand-mark brand-mark-footer"
            >
              <span className="brand-dot" />
              CRIZAL <span>&amp; Co.</span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/50">
              Event reels. Short-form stories.
            </p>
            <a
              href="mailto:team.crizalandco@gmail.com"
              className="mt-4 block text-sm text-white/70 hover:text-[var(--gold)]"
            >
              team.crizalandco@gmail.com
            </a>
            <a
              href="tel:+917075707442"
              className="mt-2 block text-sm text-white/70 hover:text-[var(--gold)]"
            >
              +91 70757 07442
            </a>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={onNavigate}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>Your event. Your footage. Your reel.</span>
          <span>© {new Date().getFullYear()} CRIZAL &amp; Co.</span>
        </div>
      </div>
    </footer>
  );
}
