import React from 'react';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'Armory cut our claims processing time by 70%. The custom agents learned our compliance rules in days, not months.',
    name: 'Sarah Chen',
    role: 'VP of Operations',
    company: 'Aetna',
    initials: 'SC',
    accent: '#FFC801',
  },
  {
    id: 2,
    quote:
      "We automated 14 manual workflows in the first week. Our team now spends time on strategy, not copy-pasting data between systems.",
    name: 'Marcus Rivera',
    role: 'Head of Data Engineering',
    company: 'Cigna',
    initials: 'MR',
    accent: '#FF9932',
  },
  {
    id: 3,
    quote:
      'The audit trail and SOC 2 compliance made it easy to get sign-off from legal. Deployment took a single afternoon.',
    name: 'Priya Nair',
    role: 'Chief Compliance Officer',
    company: 'Anthem',
    initials: 'PN',
    accent: '#D9E8E2',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <header className="testimonials__header">
          <p className="testimonials__eyebrow">Social Proof</p>
          <h2 className="testimonials__heading" id="testimonials-heading">
            Trusted by teams that can't<br />afford downtime
          </h2>
        </header>

        <ul className="testimonials__grid" role="list">
          {TESTIMONIALS.map(t => (
            <li key={t.id} className="testimonial-card" role="listitem">
              {/* Quote mark */}
              <span className="testimonial-card__quote-mark" aria-hidden="true">"</span>

              <blockquote className="testimonial-card__body">
                <p className="testimonial-card__text">{t.quote}</p>
                <footer className="testimonial-card__author">
                  <div
                    className="testimonial-card__avatar"
                    style={{ background: `${t.accent}22`, border: `1px solid ${t.accent}44` }}
                    aria-hidden="true"
                  >
                    <span style={{ color: t.accent }}>{t.initials}</span>
                  </div>
                  <div>
                    <cite className="testimonial-card__name">{t.name}</cite>
                    <p className="testimonial-card__role">{t.role}, {t.company}</p>
                  </div>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
