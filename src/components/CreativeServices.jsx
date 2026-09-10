import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { creativeServices } from '../data';
import { CameraIcon, FilmIcon, MailIcon, SparkIcon } from './Icons';

const icons = { film: FilmIcon, spark: SparkIcon, mail: MailIcon, camera: CameraIcon };

export default function CreativeServices() {
  return (
    <section id="creative" className="section-shell section-dark-band">
      <div className="section-container">
        <SectionHeading eyebrow="Our reel services" title="Invites, events, brands and businesses." copy="From an invitation reel before the event to a promotion reel for your business, we turn ideas and footage into short-form stories people want to watch." dark />
        <div className="mt-12 grid gap-px overflow-hidden border border-white/15 bg-white/15 md:grid-cols-2">
          {creativeServices.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <motion.article key={service.title} initial={{ opacity: 0, y: index % 2 === 0 ? 32 : -32, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: 'easeOut', delay: index * 0.08 }} className="group bg-[var(--charcoal)] p-6 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-serif text-3xl text-[var(--gold)]">{service.number}</span>
                  <Icon className="h-7 w-7 text-[var(--gold)] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
                </div>
                <h3 className="mt-14 font-serif text-3xl text-[var(--ivory)]">{service.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">{service.detail}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
