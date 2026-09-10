import React from 'react';
import { motion } from 'framer-motion';
import { eventCategories } from '../data';

export default function EventCategories() {
  return (
    <section id="events" className="section-shell image-section image-section-events">
      <div className="section-container">
        <div className="max-w-2xl"><div className="eyebrow">Reels for every event</div><h2 className="display-heading mt-5">We handle the <em className="text-[var(--wine)]">story.</em></h2><p className="body-copy mt-6">Whatever you are celebrating, we find the movement, emotion and details that deserve to become a reel.</p></div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {eventCategories.map((event, index) => (
            <motion.article key={event.title} initial={{ opacity: 0, y: index % 2 === 0 ? 34 : -34, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: 'easeOut', delay: index * 0.06 }} className="group relative min-h-[280px] overflow-hidden bg-[var(--charcoal)]">
              <img src={event.image} alt={`${event.title} event atmosphere`} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-5"><h3 className="font-serif text-2xl text-white">{event.title}</h3><p className="mt-2 text-xs leading-5 text-white/70">{event.description}</p></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
