import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { CloudIcon, DeviceIcon, LightningIcon, TargetIcon } from './Icons';
import { whyChooseUs } from '../data';

const iconMap = {
  lightning: LightningIcon,
  target: TargetIcon,
  device: DeviceIcon,
  cloud: CloudIcon,
};

export default function WhyChooseUs() {
  return (
    <section className="section-shell">
      <div className="section-container">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A partner built for speed, quality, and scale."
          copy="CRIZAL & Co. helps businesses grow with fast, modern websites and consistent content management."
        />

        <div className="mt-8 sm:mt-12 grid gap-3 sm:gap-4">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="glass-panel flex flex-col gap-3 sm:gap-4 rounded-[18px] sm:rounded-[22px] p-4 sm:p-5 sm:flex-row sm:items-start"
              >
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex-shrink-0">
                  <Icon />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-medium tracking-[-0.03em] text-slate-950 dark:text-slate-100">{item.title}</h3>
                  <p className="mt-1 sm:mt-2 text-xs sm:text-sm font-normal leading-6 sm:leading-7 text-slate-500 dark:text-slate-400">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
