import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { results } from '../data';
import { CheckIcon } from './Icons';

export default function Results() {
  return (
    <section className="section-shell">
      <div className="section-container">
        <SectionHeading
          eyebrow="Results"
          title="Outcomes that move the business forward."
          copy="The right mix of speed, design, and content helps your brand look active and credible from day one."
        />

        <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="glass-panel rounded-[18px] sm:rounded-[20px] p-4 sm:p-6"
            >
              <div className="flex h-10 sm:h-11 w-10 sm:w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <CheckIcon />
              </div>
              <h3 className="mt-3 sm:mt-5 text-base sm:text-lg font-medium tracking-[-0.03em] text-slate-950 dark:text-slate-100">{item}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
