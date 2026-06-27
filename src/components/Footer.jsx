import React from 'react';
import { ArmoryLogo, BoltIcon } from './Icons';
import './Footer.css';

const LINKS = {
  Product: ['Custom Agents', 'Process Automation', 'Data Intelligence', 'Integrations', 'Security'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
};

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <a href="#top" className="footer__logo" aria-label="Armory home">
            <ArmoryLogo />
            <span className="footer__logo-text">armory</span>
          </a>
          <p className="footer__tagline">
            Power your future with AI.<br />
            Deploy agents. Automate workflows.<br />
            Scale intelligence.
          </p>
          <a href="#pricing" className="footer__cta">
            <BoltIcon size={14} color="var(--oceanic-noir)" />
            Start for free
          </a>
        </div>

        {/* Links */}
        {Object.entries(LINKS).map(([group, items]) => (
          <nav key={group} className="footer__nav" aria-label={`${group} links`}>
            <h3 className="footer__nav-heading">{group}</h3>
            <ul>
              {items.map(item => (
                <li key={item}>
                  <a href="#top" className="footer__nav-link">{item}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} Armory Technologies, Inc. All rights reserved.
          </p>
          <p className="footer__built">
            Built with{' '}
            <BoltIcon size={12} color="var(--forsythia)" />
            {' '}AI-powered automation
          </p>
        </div>
      </div>
    </footer>
  );
}
