import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { businessCategories, inquiryOptions } from "../data";

const fieldClass = "form-field";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: "", message: "" });
    const form = event.currentTarget;
    try {
      const response = await fetch("https://formspree.io/f/mzebodwd", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        form.reset();
        setSubmitStatus({
          type: "success",
          message: "Your inquiry is on its way. We will be in touch soon.",
        });
      } else
        setSubmitStatus({
          type: "error",
          message: "We could not send that just now. Please try again.",
        });
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-shell bg-[var(--paper)]">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <SectionHeading
              eyebrow="Contact us for anything you need to promote"
              title="Let's make your story visible."
              copy="Invitation reel, event reel, personal promotion, brand promotion or social media handling - tell us what you want to promote."
            />
            <div className="contact-aside">
              <span>CRIZAL &amp; Co.</span>
              <p>Events. Brands. Businesses. Reels.</p>
              <p>మీకు promote చేయాల్సిన ఏదైనా ఉంటే మమ్మల్ని సంప్రదించండి.</p>
              <a href="mailto:team.crizalandco@gmail.com">team.crizalandco@gmail.com</a>
              <a href="tel:+917075707442">+91 70757 07442</a>
            </div>
          </div>
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="inquiry-form"
          >
            <input
              type="text"
              name="_gotcha"
              className="hidden"
              tabIndex="-1"
              autoComplete="off"
            />
            <input
              type="hidden"
              name="_subject"
              value="New CRIZAL & Co. promotion inquiry"
            />
            <div className="form-section-label">Your details / మీ వివరాలు</div>
            <div className="form-grid">
              <label>
                Name / పేరు
                <input
                  className={fieldClass}
                  name="name"
                  type="text"
                  placeholder="Your name / మీ పేరు"
                  required
                />
              </label>
              <label>
                Phone / ఫోన్
                <input
                  className={fieldClass}
                  name="phone"
                  type="tel"
                  placeholder="Your phone number"
                  required
                />
              </label>
              <label>
                Email
                <input
                  className={fieldClass}
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>
            <div className="form-section-label">
              What are you promoting? / ఏమి promote చేయాలి?
            </div>
            <p className="-mt-2 mb-5 text-xs text-[var(--muted)]">
              The remaining details are optional - submit them only if you want to share them.
            </p>
            <div className="form-grid">
              <label>
                Category
                <select className={fieldClass} name="eventType" defaultValue="">
                  <option value="" disabled>
                    Select a category
                  </option>
                  {inquiryOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                Event or launch date
                <input className={fieldClass} name="eventDate" type="date" />
              </label>
              <label>
                Business type
                <select
                  className={fieldClass}
                  name="businessType"
                  defaultValue=""
                >
                  <option value="">Select if applicable</option>
                  {businessCategories.map((business) => (
                    <option key={business}>{business}</option>
                  ))}
                </select>
              </label>
              <label>
                Business / event name
                <input
                  className={fieldClass}
                  name="businessName"
                  type="text"
                  placeholder="Business, brand or event name"
                />
              </label>
            </div>
            <div className="form-section-label">
              Choose your service / మీకు కావాల్సిన service
            </div>
            <div className="option-grid">
              <label className="option-pill">
                <input
                  type="checkbox"
                  name="requirements"
                  value="Invitation Reel"
                />
                Invitation Reel
              </label>
              <label className="option-pill">
                <input type="checkbox" name="requirements" value="Event Reel" />
                Event Reel
              </label>
              <label className="option-pill">
                <input
                  type="checkbox"
                  name="requirements"
                  value="Personal Promotion Reel"
                />
                Personal Promotion Reel
              </label>
              <label className="option-pill">
                <input
                  type="checkbox"
                  name="requirements"
                  value="Brand Promotion Reel"
                />
                Brand Promotion Reel
              </label>
              <label className="option-pill">
                <input
                  type="checkbox"
                  name="requirements"
                  value="Social Media Handling"
                />
                Social Media Handling
              </label>
            </div>
            <label className="mt-8 block">
              Tell us what you need / మీ అవసరం
              <textarea
                className={`${fieldClass} min-h-32`}
                name="message"
                placeholder="Tell us about your event, business, brand or promotion..."
              />
            </label>
            {submitStatus.message ? (
              <p role="status" className={`form-status ${submitStatus.type}`}>
                {submitStatus.message}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className="button button-dark mt-8 w-full sm:w-auto"
            >
              {isSubmitting ? "Sending..." : "Contact us / సంప్రదించండి"}{" "}
              <span aria-hidden="true">↗</span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
