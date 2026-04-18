import React from 'react';

export default function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="max-w-4xl">
      <div className="section-label">{eyebrow}</div>
      <h2 className="section-title text-balance">{title}</h2>
      {copy ? <p className="section-copy mt-5">{copy}</p> : null}
    </div>
  );
}
