import React from 'react';

export default function CTA() {
  return (
    <section className="section-shell bg-[var(--gold)] text-[var(--charcoal)]">
      <div className="section-container grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div><div className="eyebrow eyebrow-dark">Start with your footage</div><h2 className="display-heading mt-5 max-w-3xl">Have a reel in mind?</h2><p className="mt-5 max-w-xl text-base leading-8 text-black/65">Wedding, birthday, party, college or corporate event - send us the story and let&apos;s make it replayable.</p></div>
        <a href="#contact" className="button button-dark">Request a reel <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
