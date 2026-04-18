import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { processSteps } from '../data';

export default function Process() {
  return (
    <section id="process" className="section-shell">
      <div className="section-container">
        <SectionHeading
          eyebrow="Process"
          title="A simple path from idea to scale."
          copy="Our workflow keeps every milestone focused, clear, and aligned with your 24-hour launch target."
        />

        <div className="mt-8 sm:mt-12 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="glass-panel relative overflow-hidden rounded-[18px] sm:rounded-[22px] p-4 sm:p-6"
            >
              <div className="mb-4 sm:mb-5 inline-flex h-10 sm:h-11 w-10 sm:w-11 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xs sm:text-sm font-medium text-[var(--accent)]">
                {step.step}
              </div>
              <h3 className="text-base sm:text-lg font-medium tracking-[-0.03em] text-slate-950 dark:text-slate-100">{step.title}</h3>
              <p className="mt-2 sm:mt-3 text-xs sm:text-sm font-normal leading-6 sm:leading-7 text-slate-500 dark:text-slate-400">{step.description}</p>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-[var(--accent)] to-transparent opacity-50" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
