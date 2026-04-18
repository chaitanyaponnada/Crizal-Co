import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { CodeIcon, CloudIcon, ContentIcon, SparkIcon } from './Icons';
import { services } from '../data';

const iconMap = {
  code: CodeIcon,
  cloud: CloudIcon,
  content: ContentIcon,
  spark: SparkIcon,
};

export default function Services() {
  return (
    <section id="services" className="section-shell">
      <div className="section-container">
        <SectionHeading
          eyebrow="Services"
          title="Everything you need to launch with confidence."
          copy="From fast website builds to consistent social content, we keep your digital presence modern, active, and growth-ready."
        />

        <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="glass-panel group rounded-[18px] sm:rounded-[22px] p-4 sm:p-6 transition duration-300 ease-out hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.22)] min-h-fit"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] transition duration-300 group-hover:scale-105 group-hover:bg-blue-500/15">
                  <Icon />
                </div>
                <h3 className="mt-5 text-xl font-medium tracking-[-0.03em] text-slate-950 dark:text-slate-100">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-7 text-slate-500 dark:text-slate-400">
                  {service.description}
                </p>
                <p className="mt-4 text-sm font-normal leading-7 text-slate-400 dark:text-slate-500">
                  {service.detail}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
