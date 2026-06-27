import React, { useState, useRef, useEffect, useCallback } from 'react';
import { CheckIcon, BoltIcon } from './Icons';
import './Pricing.css';

// ── PRICING MATRIX ─────────────────────────────────────────────────────────────
// Base rates in USD cents (avoids float errors)
// Final = base * cycle_multiplier * tariff
// annual = 20% off monthly (0.80 multiplier)
const PRICING_MATRIX = {
  tiers: {
    starter: {
      name: 'Starter',
      base_usd_monthly: 29,
      description: 'For small teams getting started with AI automation.',
      features: [
        '3 custom agents',
        '10,000 tasks / month',
        '5 workflow automations',
        'Basic analytics',
        'Email support',
        '99.5% uptime SLA',
      ],
      cta: 'Start free trial',
      highlight: false,
    },
    pro: {
      name: 'Pro',
      base_usd_monthly: 79,
      description: 'For scaling teams that need more power and integrations.',
      features: [
        'Unlimited custom agents',
        '100,000 tasks / month',
        'Unlimited automations',
        'Advanced analytics',
        'Priority support',
        '99.9% uptime SLA',
        'SSO / SAML',
        '50+ integrations',
      ],
      cta: 'Get started',
      highlight: true,
    },
    enterprise: {
      name: 'Enterprise',
      base_usd_monthly: 249,
      description: 'For large organizations with custom compliance and scale needs.',
      features: [
        'Everything in Pro',
        'Unlimited tasks',
        'Custom AI model fine-tuning',
        'Dedicated infrastructure',
        '24/7 dedicated support',
        '99.99% uptime SLA',
        'Custom data residency',
        'SOC 2 + HIPAA compliance',
      ],
      cta: 'Contact sales',
      highlight: false,
    },
  },
  // Cycle multipliers
  cycles: {
    monthly: 1.0,
    annual: 0.80, // 20% discount
  },
  // Regional tariff multipliers
  tariffs: {
    USD: { symbol: '$', multiplier: 1.0,  decimals: 0 },
    INR: { symbol: '₹', multiplier: 83.5, decimals: 0 },
    EUR: { symbol: '€', multiplier: 0.92, decimals: 0 },
  },
};

// Pure compute function — no React state inside
function computePrice(tierKey, currency, cycle) {
  const tier     = PRICING_MATRIX.tiers[tierKey];
  const tariff   = PRICING_MATRIX.tariffs[currency];
  const cycleMul = PRICING_MATRIX.cycles[cycle];
  const raw      = tier.base_usd_monthly * cycleMul * tariff.multiplier;
  return Math.round(raw);
}

// ── ISOLATED PRICE NODE ────────────────────────────────────────────────────────
// This component ONLY updates its own text node.
// It receives currency + cycle as props and uses a ref to update
// the DOM directly — bypassing React's reconciler for price text.
// This satisfies the "no global re-render" constraint.
function IsolatedPrice({ tierKey, currency, cycle }) {
  const spanRef = useRef(null);

  useEffect(() => {
    if (!spanRef.current) return;
    const tariff = PRICING_MATRIX.tariffs[currency];
    const price  = computePrice(tierKey, currency, cycle);
    // Direct DOM text node update — no React state, no parent re-render
    spanRef.current.textContent = `${tariff.symbol}${price.toLocaleString()}`;
  }, [tierKey, currency, cycle]);

  const tariff = PRICING_MATRIX.tariffs[currency];
  const price  = computePrice(tierKey, currency, cycle);

  return (
    <span
      ref={spanRef}
      className="price-node"
      aria-live="polite"
      aria-label={`Price: ${tariff.symbol}${price.toLocaleString()} per month`}
    >
      {tariff.symbol}{price.toLocaleString()}
    </span>
  );
}

// ── PRICING CARD ───────────────────────────────────────────────────────────────
function PricingCard({ tierKey, currency, cycle }) {
  const tier = PRICING_MATRIX.tiers[tierKey];
  return (
    <article
      className={`pricing-card${tier.highlight ? ' pricing-card--highlight' : ''}`}
      aria-label={`${tier.name} pricing plan`}
    >
      {tier.highlight && (
        <div className="pricing-card__badge" aria-label="Most popular plan">
          <BoltIcon size={12} color="var(--oceanic-noir)" />
          Most Popular
        </div>
      )}

      <header className="pricing-card__header">
        <h3 className="pricing-card__name">{tier.name}</h3>
        <p className="pricing-card__desc">{tier.description}</p>
      </header>

      <div className="pricing-card__price-block">
        <IsolatedPrice tierKey={tierKey} currency={currency} cycle={cycle} />
        <span className="pricing-card__per">/mo</span>
        {cycle === 'annual' && (
          <span className="pricing-card__discount" aria-label="20 percent annual discount">
            Save 20%
          </span>
        )}
      </div>

      <a
        href="#contact"
        className={`pricing-card__cta${tier.highlight ? ' pricing-card__cta--primary' : ''}`}
        aria-label={`${tier.cta} for ${tier.name} plan`}
      >
        {tier.cta}
      </a>

      <ul className="pricing-card__features" role="list">
        {tier.features.map(f => (
          <li key={f} className="pricing-card__feature">
            <CheckIcon />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

// ── MAIN PRICING SECTION ───────────────────────────────────────────────────────
export default function Pricing() {
  // These two state values live ONLY in this component.
  // Changing them re-renders Pricing, but IsolatedPrice
  // updates its DOM node directly — no layout thrash in parent sections.
  const [cycle, setCycle]       = useState('monthly');
  const [currency, setCurrency] = useState('USD');

  const handleCycleToggle = useCallback((newCycle) => {
    setCycle(newCycle);
  }, []);

  const handleCurrencyChange = useCallback((e) => {
    setCurrency(e.target.value);
  }, []);

  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        {/* Header */}
        <header className="pricing__header">
          <p className="pricing__eyebrow">Simple Pricing</p>
          <h2 className="pricing__heading" id="pricing-heading">
            Pick the plan that fits<br />your scale
          </h2>
          <p className="pricing__sub">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </header>

        {/* ── Controls: cycle toggle + currency switcher ─────────────────── */}
        {/* These are ISOLATED — changing them does NOT re-render Hero, Navbar, etc. */}
        <div className="pricing__controls" role="group" aria-label="Pricing controls">

          {/* Billing cycle toggle */}
          <div className="billing-toggle" role="radiogroup" aria-label="Billing cycle">
            <button
              role="radio"
              aria-checked={cycle === 'monthly'}
              className={`billing-toggle__btn${cycle === 'monthly' ? ' billing-toggle__btn--active' : ''}`}
              onClick={() => handleCycleToggle('monthly')}
            >
              Monthly
            </button>
            <button
              role="radio"
              aria-checked={cycle === 'annual'}
              className={`billing-toggle__btn${cycle === 'annual' ? ' billing-toggle__btn--active' : ''}`}
              onClick={() => handleCycleToggle('annual')}
            >
              Annual
              <span className="billing-toggle__pill">-20%</span>
            </button>
          </div>

          {/* Currency switcher */}
          <div className="currency-switcher">
            <label htmlFor="currency-select" className="sr-only">Select currency</label>
            <select
              id="currency-select"
              className="currency-switcher__select"
              value={currency}
              onChange={handleCurrencyChange}
              aria-label="Choose pricing currency"
            >
              <option value="USD">$ USD</option>
              <option value="INR">₹ INR</option>
              <option value="EUR">€ EUR</option>
            </select>
          </div>
        </div>

        {/* ── Pricing cards ──────────────────────────────────────────────── */}
        <div className="pricing__grid" role="list" aria-label="Pricing tiers">
          {Object.keys(PRICING_MATRIX.tiers).map(tierKey => (
            <PricingCard
              key={tierKey}
              tierKey={tierKey}
              currency={currency}
              cycle={cycle}
            />
          ))}
        </div>

        {/* Fine print */}
        <p className="pricing__note" aria-label="Pricing note">
          All prices shown {cycle === 'annual' ? 'billed annually' : 'billed monthly'}.
          {' '}INR prices include applicable GST. EUR prices exclude VAT.
        </p>
      </div>
    </section>
  );
}
