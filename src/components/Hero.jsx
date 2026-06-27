import React, { useEffect, useRef } from 'react';
import { BoltIcon, GridPattern, RadialGlow, ArrowRightIcon } from './Icons';
import './Hero.css';

const COMPANIES = ['Aetna', 'Cigna', 'Anthem', 'UnitedHealth', 'Humana', 'CVS Health'];

export default function Hero() {
  const heroRef = useRef(null);

  // Subtle parallax on mouse move
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPct = (clientX / innerWidth - 0.5) * 20;
      const yPct = (clientY / innerHeight - 0.5) * 10;
      hero.style.setProperty('--px', `${xPct}px`);
      hero.style.setProperty('--py', `${yPct}px`);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section className="hero" id="top" aria-label="Hero — Power your future with AI" ref={heroRef}>
      {/* Background layers */}
      <div className="hero__bg" aria-hidden="true">
        <GridPattern />
        <RadialGlow color="#FFC801" cx="60%" cy="40%" r="45%" />
        <RadialGlow color="#FF9932" cx="20%" cy="80%" r="35%" />
        {/* 3D-style floating blocks */}
        <div className="hero__blocks">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="hero__block" style={{ '--i': i }} aria-hidden="true" />
          ))}
        </div>
      </div>

      <div className="container hero__content">
        {/* Badge */}
        <div className="hero__badge" role="note">
          <BoltIcon size={14} color="var(--forsythia)" />
          <span>Enterprise-Grade AI Automation</span>
        </div>

        {/* Headline */}
        <h1 className="hero__headline">
          Power your<br />
          future with AI
        </h1>

        {/* Subheadline */}
        <p className="hero__sub">
          Deploy custom enterprise agents and automate complex workflows.<br />
          Scale your intelligence with Armory today.
        </p>

        {/* CTAs */}
        <div className="hero__actions">
          <a href="#pricing" className="hero__btn hero__btn--primary" aria-label="Build a workflow with Armory">
            <BoltIcon size={16} color="var(--oceanic-noir)" />
            Build A Workflow
          </a>
          <a href="#features" className="hero__btn hero__btn--ghost" aria-label="See how Armory works">
            See how it works
            <ArrowRightIcon size={16} />
          </a>
        </div>

        {/* Social proof numbers */}
        <dl className="hero__stats">
          <div className="hero__stat">
            <dt className="hero__stat-label">Workflows automated</dt>
            <dd className="hero__stat-value">2.4M+</dd>
          </div>
          <div className="hero__stat-divider" aria-hidden="true" />
          <div className="hero__stat">
            <dt className="hero__stat-label">Time saved weekly</dt>
            <dd className="hero__stat-value">840hrs</dd>
          </div>
          <div className="hero__stat-divider" aria-hidden="true" />
          <div className="hero__stat">
            <dt className="hero__stat-label">Enterprise clients</dt>
            <dd className="hero__stat-value">300+</dd>
          </div>
        </dl>
      </div>

      {/* Companies strip */}
      <div className="hero__logos" aria-label="Trusted by leading companies">
        <p className="hero__logos-label">Trusted by industry leaders</p>
        <ul className="hero__logos-list" role="list">
          {COMPANIES.map(name => (
            <li key={name} className="hero__logo-item">
              <span className="hero__logo-name">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
