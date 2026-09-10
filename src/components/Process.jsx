import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { processSteps } from '../data';

export default function Process() {
  return (
    <section id="process" className="section-shell process-section">
      <div className="section-container"><SectionHeading eyebrow="How we make the reel" title="From raw footage to final feeling." copy="A clear, human process that keeps your event story focused while leaving room for the good ideas." /><div className="mt-14 grid gap-0 border-t border-[var(--line)] md:grid-cols-5">{processSteps.map((step, index) => <motion.article key={step.number} initial={{ opacity: 0, y: index % 2 === 0 ? 28 : -28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.08 }} className="process-step"><span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></motion.article>)}</div></div>
    </section>
  );
}
