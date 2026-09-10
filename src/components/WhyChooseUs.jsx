import React from 'react';
import { motion } from 'framer-motion';
import { reasons } from '../data';

export default function WhyChooseUs() {
  return <section id="about" className="section-shell bg-[var(--paper)]"><div className="section-container"><div className="max-w-2xl"><div className="eyebrow">Why CRIZAL &amp; Co.</div><h2 className="display-heading mt-5">A little more care in every <em className="text-[var(--wine)]">cut.</em></h2></div><div className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">{reasons.map((reason, index) => <motion.article key={reason.number} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="reason-item"><span>{reason.number}</span><h3>{reason.title}</h3><p>{reason.description}</p></motion.article>)}</div></div></section>;
}
