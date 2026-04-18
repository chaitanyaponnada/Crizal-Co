import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { LightningIcon } from './Icons';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/xpqkdnqj', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        form.reset();
        setSubmitStatus({
          type: 'success',
          message: 'Message sent successfully. We will contact you soon.',
        });
      } else {
        setSubmitStatus({
          type: 'error',
          message: 'Could not send your message right now. Please try again.',
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-shell">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something precise and powerful."
          copy="Need a website in 24 hours? Let’s get started."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-[24px] p-7"
          >
            <h3 className="text-2xl font-light tracking-[-0.04em] text-slate-950 dark:text-slate-100">CRIZAL &amp; Co.</h3>
            <p className="mt-3 text-sm font-normal uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Cloud. Content. Fast.</p>
            <p className="mt-6 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400">
              We help premium brands move quickly with high-end web design, content handling, and social media management.
            </p>
            <div className="mt-4 sm:mt-6 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[0.67rem] sm:text-[0.78rem] uppercase tracking-[0.2em] text-[var(--accent)]">
              <LightningIcon className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">24-hour delivery available</span>
              <span className="sm:hidden">24-hour delivery</span>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            onSubmit={handleSubmit}
            className="glass-panel rounded-[20px] sm:rounded-[24px] p-5 sm:p-7"
          >
            <input type="text" name="_gotcha" className="hidden" tabIndex="-1" autoComplete="off" />
            <div className="grid gap-3 sm:gap-4">
              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400" htmlFor="name">
                  Name
                </label>
                <input id="name" name="name" type="text" required placeholder="Your name" className="w-full rounded-xl sm:rounded-2xl border border-slate-200/80 bg-white/60 px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500/40 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:text-slate-100" />
              </div>
              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400" htmlFor="email">
                  Email
                </label>
                <input id="email" name="email" type="email" required placeholder="you@company.com" className="w-full rounded-xl sm:rounded-2xl border border-slate-200/80 bg-white/60 px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500/40 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:text-slate-100" />
              </div>
              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400" htmlFor="message">
                  Message
                </label>
                <textarea id="message" name="message" rows="4" required placeholder="Tell us about your project." className="w-full rounded-xl sm:rounded-2xl border border-slate-200/80 bg-white/60 px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500/40 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:text-slate-100" />
              </div>
              {submitStatus.message ? (
                <p
                  className={`text-xs sm:text-sm ${
                    submitStatus.type === 'success' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {submitStatus.message}
                </p>
              ) : null}
              <button type="submit" disabled={isSubmitting} className="premium-button premium-button-primary mt-2 disabled:cursor-not-allowed disabled:opacity-70">
                {isSubmitting ? 'Sending...' : "Let's Build Together"}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
