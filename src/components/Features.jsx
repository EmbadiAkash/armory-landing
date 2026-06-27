import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  AgentIcon, PipelineIcon, DataIcon,
  ShieldIcon, IntegrationIcon, SpeedIcon, ChevronDownIcon
} from './Icons';
import './Features.css';

const FEATURES = [
  {
    id: 0,
    icon: <AgentIcon />,
    title: 'Custom Agents',
    tag: 'Core',
    description:
      'Deploy intelligent agents trained on your internal data and processes. Each agent adapts to context, escalates when needed, and integrates natively with your existing stack.',
    metric: '10x faster',
    metricLabel: 'task resolution',
    size: 'large',
  },
  {
    id: 1,
    icon: <PipelineIcon />,
    title: 'Process Automation',
    tag: 'Workflow',
    description:
      'Map, automate, and monitor any multi-step business process. Visual workflow builder with conditional branching, error recovery, and real-time execution logs.',
    metric: '98.6%',
    metricLabel: 'uptime SLA',
    size: 'medium',
  },
  {
    id: 2,
    icon: <DataIcon />,
    title: 'Data Intelligence',
    tag: 'Analytics',
    description:
      'Turn raw data streams into actionable intelligence. Live dashboards, anomaly detection, and natural-language querying over your entire data warehouse.',
    metric: '<200ms',
    metricLabel: 'query latency',
    size: 'medium',
  },
  {
    id: 3,
    icon: <ShieldIcon />,
    title: 'Enterprise Security',
    tag: 'Compliance',
    description:
      'SOC 2 Type II certified. Role-based access control, end-to-end encryption, audit trails, and data residency controls for regulated industries.',
    metric: 'SOC 2',
    metricLabel: 'Type II certified',
    size: 'small',
  },
  {
    id: 4,
    icon: <IntegrationIcon />,
    title: 'Native Integrations',
    tag: 'Connect',
    description:
      'Pre-built connectors for 200+ tools — Salesforce, Slack, SAP, Snowflake, and more. REST, GraphQL, and webhook support for custom integrations.',
    metric: '200+',
    metricLabel: 'integrations',
    size: 'small',
  },
  {
    id: 5,
    icon: <SpeedIcon />,
    title: 'Sub-second Speed',
    tag: 'Performance',
    description:
      'Edge-deployed inference with <50ms response times. Auto-scaling infrastructure that handles 10M+ events per day without configuration.',
    metric: '50ms',
    metricLabel: 'avg response',
    size: 'small',
  },
];

const MOBILE_BREAKPOINT = 768;

export default function Features() {
  // Active bento index on desktop (hover)
  const [activeDesktop, setActiveDesktop] = useState(null);
  // Open accordion index on mobile
  const [activeAccordion, setActiveAccordion] = useState(null);
  // Whether we are in mobile view
  const [isMobile, setIsMobile] = useState(window.innerWidth < MOBILE_BREAKPOINT);

  // Refs so resize handler sees latest state without stale closure
  const activeDesktopRef = useRef(activeDesktop);
  const isMobileRef = useRef(isMobile);

  useEffect(() => { activeDesktopRef.current = activeDesktop; }, [activeDesktop]);
  useEffect(() => { isMobileRef.current = isMobile; }, [isMobile]);

  // ── CONTEXT LOCK ─────────────────────────────────────────────────────────────
  // When user is hovering a bento card and resizes past mobile breakpoint,
  // transfer that exact index to the accordion state.
  const handleResize = useCallback(() => {
    const nowMobile = window.innerWidth < MOBILE_BREAKPOINT;
    const wasMobile = isMobileRef.current;

    if (nowMobile !== wasMobile) {
      setIsMobile(nowMobile);

      // Crossing desktop → mobile: transfer active bento index to accordion
      if (nowMobile && !wasMobile && activeDesktopRef.current !== null) {
        setActiveAccordion(activeDesktopRef.current);
      }

      // Crossing mobile → desktop: optionally clear accordion
      if (!nowMobile && wasMobile) {
        setActiveAccordion(null);
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  // Accordion toggle
  const toggleAccordion = (id) => {
    setActiveAccordion(prev => (prev === id ? null : id));
  };

  return (
    <section className="features" id="features" aria-labelledby="features-heading">
      <div className="container">
        {/* Section header */}
        <header className="features__header">
          <p className="features__eyebrow">Platform Capabilities</p>
          <h2 className="features__heading" id="features-heading">
            Everything your team needs<br />to move at AI speed
          </h2>
          <p className="features__sub">
            Six purpose-built capabilities that cover the full automation lifecycle —
            from intelligent agents to enterprise-grade security.
          </p>
        </header>

        {/* ── DESKTOP: Bento Grid ───────────────────────────────────────────── */}
        <div
          className="features__bento"
          role="list"
          aria-label="Feature highlights"
        >
          {FEATURES.map(feat => (
            <article
              key={feat.id}
              className={`bento-card bento-card--${feat.size}${activeDesktop === feat.id ? ' bento-card--active' : ''}`}
              role="listitem"
              onMouseEnter={() => setActiveDesktop(feat.id)}
              onMouseLeave={() => setActiveDesktop(null)}
              tabIndex={0}
              onFocus={() => setActiveDesktop(feat.id)}
              onBlur={() => setActiveDesktop(null)}
              aria-label={feat.title}
            >
              <div className="bento-card__icon">{feat.icon}</div>
              <span className="bento-card__tag">{feat.tag}</span>
              <h3 className="bento-card__title">{feat.title}</h3>
              <p className="bento-card__desc">{feat.description}</p>
              <div className="bento-card__metric">
                <span className="bento-card__metric-value">{feat.metric}</span>
                <span className="bento-card__metric-label">{feat.metricLabel}</span>
              </div>
              {/* Hover glow */}
              <div className="bento-card__glow" aria-hidden="true" />
            </article>
          ))}
        </div>

        {/* ── MOBILE: Accordion ─────────────────────────────────────────────── */}
        <div
          className="features__accordion"
          role="list"
          aria-label="Feature highlights"
        >
          {FEATURES.map(feat => {
            const isOpen = activeAccordion === feat.id;
            return (
              <div
                key={feat.id}
                className={`accordion-item${isOpen ? ' accordion-item--open' : ''}`}
                role="listitem"
              >
                <button
                  className="accordion-item__trigger"
                  onClick={() => toggleAccordion(feat.id)}
                  aria-expanded={isOpen}
                  aria-controls={`accordion-panel-${feat.id}`}
                  id={`accordion-header-${feat.id}`}
                >
                  <span className="accordion-item__icon">{feat.icon}</span>
                  <span className="accordion-item__title">{feat.title}</span>
                  <span className="accordion-item__chevron" aria-hidden="true">
                    <ChevronDownIcon size={20} />
                  </span>
                </button>
                <div
                  id={`accordion-panel-${feat.id}`}
                  className="accordion-item__panel"
                  role="region"
                  aria-labelledby={`accordion-header-${feat.id}`}
                  aria-hidden={!isOpen}
                >
                  <div className="accordion-item__body">
                    <p className="accordion-item__desc">{feat.description}</p>
                    <div className="accordion-item__metric">
                      <span className="accordion-item__metric-value">{feat.metric}</span>
                      <span className="accordion-item__metric-label">{feat.metricLabel}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
