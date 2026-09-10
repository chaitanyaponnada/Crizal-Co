import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, copy, dark = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className={dark ? 'text-[var(--ivory)]' : ''}
    >
      <div className={`eyebrow ${dark ? 'eyebrow-light' : ''}`}>{eyebrow}</div>
      <h2 className="display-heading mt-5 max-w-4xl">{title}</h2>
      {copy ? <p className={`body-copy mt-5 max-w-2xl ${dark ? 'text-white/60' : ''}`}>{copy}</p> : null}
    </motion.div>
  );
}
