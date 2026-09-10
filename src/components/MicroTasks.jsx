import React from 'react';
import { motion } from 'framer-motion';
import { microTasks } from '../data';

export default function MicroTasks() {
  return (
    <section id="micro-tasks" className="section-shell bg-[var(--wine)] text-[var(--ivory)]">
      <div className="section-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <div className="eyebrow eyebrow-light">One requirement is enough</div>
          <h2 className="display-heading mt-5">Need just <em className="text-[var(--gold)]">one reel?</em></h2>
          <p className="mt-6 max-w-md text-base leading-8 text-white/70">You do not need a full content package. Send one invitation, one event folder, one product or one business idea and we will make the reel.</p>
          <a href="#contact" className="button button-light mt-8">Start one reel <span aria-hidden="true">↗</span></a>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {microTasks.map((task, index) => (
            <motion.a key={task} href="#contact" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.05 }} className="group border-b border-white/20 py-4 text-lg font-serif text-white/90 transition-colors hover:text-[var(--gold)]">
              <span className="mr-4 text-xs font-sans text-[var(--gold)]">0{index + 1}</span>{task}<span className="float-right opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">↗</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
