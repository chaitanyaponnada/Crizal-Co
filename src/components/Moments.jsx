import React from 'react';
import { motion } from 'framer-motion';
import { moments } from '../data';

export default function Moments() {
  return (
    <section id="moments" className="section-shell moments-section">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><div className="eyebrow">Moments</div><h2 className="display-heading mt-5">A visual language for <em className="text-[var(--wine)]">your moment.</em></h2></div><p className="max-w-xs text-sm leading-6 text-[var(--muted)]">A growing canvas for the celebrations, stories and creative work we help bring to life.</p></div>
        <div className="mt-12 grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
          {moments.map((moment, index) => (
            <motion.figure key={moment.title} initial={{ opacity: 0, y: index % 2 === 0 ? 30 : -30, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: 'easeOut', delay: index * 0.08 }} className={`group relative overflow-hidden bg-[var(--charcoal)] ${index === 0 ? 'min-h-[420px] md:row-span-2' : 'min-h-[200px]'}`}>
              <img src={moment.image} alt={`${moment.title} visual placeholder`} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" /><figcaption className="absolute bottom-0 p-6"><span className="eyebrow eyebrow-light">{moment.label}</span><h3 className="mt-2 font-serif text-3xl text-white">{moment.title}</h3></figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
