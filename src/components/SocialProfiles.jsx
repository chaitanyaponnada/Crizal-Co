import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { socialProfiles } from '../data';

export default function SocialProfiles() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProfile = socialProfiles[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % socialProfiles.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const showProfile = (index) => setActiveIndex((index + socialProfiles.length) % socialProfiles.length);

  return (
    <section id="profiles" className="section-shell section-dark-band overflow-hidden">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}>
          <div className="eyebrow eyebrow-light">Stories worth following</div>
          <h2 className="mt-6 max-w-5xl font-serif text-[clamp(3rem,8vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.045em] text-[var(--ivory)]">A closer look at the <em className="text-[var(--gold)]">worlds</em> we help make visible.</h2>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9]">
            <AnimatePresence mode="wait">
              <motion.img key={activeProfile.url} src={activeProfile.image} alt={`${activeProfile.name} visual`} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} className="absolute inset-0 h-full w-full object-cover" />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">Featured profile</p>
                <p className="mt-2 font-serif text-3xl text-white sm:text-5xl">{activeProfile.name}</p>
              </div>
              <a href={activeProfile.url} target="_blank" rel="noopener noreferrer" className="button button-light shrink-0">Visit Instagram <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <div>
            <p className="max-w-md text-lg leading-8 text-white/65 sm:text-xl">{activeProfile.detail}. Their presence, story and audience deserve content with the same character.</p>
            <div className="mt-8 flex items-center gap-3" aria-label="Choose a social profile">
              <button type="button" onClick={() => showProfile(activeIndex - 1)} className="icon-button border-white/25 bg-white/5 text-white" aria-label="Previous profile">←</button>
              <button type="button" onClick={() => showProfile(activeIndex + 1)} className="icon-button border-white/25 bg-white/5 text-white" aria-label="Next profile">→</button>
              <span className="ml-2 text-xs font-bold uppercase tracking-[0.2em] text-white/45">0{activeIndex + 1} / 0{socialProfiles.length}</span>
            </div>
            <div className="mt-10 grid grid-cols-2 border-t border-white/15">
              {socialProfiles.map((profile, index) => <button key={profile.url} type="button" onClick={() => showProfile(index)} className={`border-b border-r border-white/15 px-3 py-4 text-left text-xs font-bold uppercase tracking-[0.12em] transition-colors sm:px-4 ${index === activeIndex ? 'text-[var(--gold)]' : 'text-white/45 hover:text-white'}`}>{profile.name}</button>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}