import React from 'react';
import { motion } from 'framer-motion';
import { businessCategories, marketingServices, socialProfiles } from '../data';

export default function DigitalMarketing() {
  return (
    <section id="marketing" className="section-shell image-section image-section-business">
      <div className="section-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
        <div>
          <div className="eyebrow">Reels for people &amp; business</div>
          <h2 className="display-heading mt-5">Make your story <em className="text-[var(--wine)]">visible.</em></h2>
          <p className="body-copy mt-6">వ్యక్తిగత బ్రాండ్లు, దుకాణాలు, రెస్టారెంట్లు మరియు local businesses కోసం promotional reels, regular social content and simple social media handling.</p>
          <a href="#contact" className="text-link mt-8 inline-flex">Promote my business <span aria-hidden="true">↗</span></a>
        </div>
        <div className="grid grid-cols-1 border-t border-[var(--line)] sm:grid-cols-2">
          {marketingServices.map((service, index) => (
            <motion.div key={service} initial={{ opacity: 0, y: index % 2 === 0 ? 24 : -24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.05 }} className="flex items-center gap-4 border-b border-[var(--line)] py-5 text-sm font-medium text-[var(--ink)]">
              <span className="text-xs text-[var(--wine)]">0{index + 1}</span>
              {service}
            </motion.div>
          ))}
          <div className="col-span-full mt-8 border-t border-[var(--line)] pt-6">
            <div className="eyebrow">Businesses we can support</div>
            <div className="mt-5 flex flex-wrap gap-2">
              {businessCategories.map((business) => <span key={business} className="border border-[var(--line)] px-3 py-2 text-xs font-medium text-[var(--muted)]">{business}</span>)}
            </div>
            <div className="mt-8 border-t border-[var(--line)] pt-6">
              <div className="eyebrow">Social profiles</div>
              <div className="mt-5 flex flex-wrap gap-2">
                {socialProfiles.map((profile) => <a key={profile.url} href={profile.url} target="_blank" rel="noopener noreferrer" className="border border-[var(--line)] px-3 py-2 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--wine)] hover:text-[var(--wine)]">{profile.name}</a>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
