import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { eventCategories } from '../data';

export default function Services() {
  return (
    <section className="section-shell bg-[var(--ivory)]">
      <div className="section-container grid gap-12 lg:grid-cols-[0.5fr_1.5fr] lg:gap-20">
        <SectionHeading eyebrow="What we do" title="One reel for every kind of celebration." copy="We take the footage from your event and turn the feeling, movement and details into a polished short-form story." />
        <div className="grid gap-0 border-t border-[var(--line)] sm:grid-cols-2">
          {eventCategories.slice(0, 4).map((event, index) => <motion.a href="#events" key={event.title} initial={{ opacity: 0, y: index % 2 === 0 ? 28 : -28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65, ease: 'easeOut', delay: index * 0.08 }} className="service-line group border-b border-[var(--line)] py-7"><span className="text-xs text-[var(--wine)]">0{index + 1}</span><span className="font-serif text-2xl">{event.title}</span><span className="service-arrow" aria-hidden="true">↗</span><p>{event.description}</p></motion.a>)}
        </div>
      </div>
    </section>
  );
}
