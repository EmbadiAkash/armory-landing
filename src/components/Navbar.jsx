import React, { useState, useEffect } from 'react';
import { ArmoryLogo, BoltIcon, MenuIcon, CloseIcon } from './Icons';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Custom Agents', href: '#features' },
  { label: 'Process Automation', href: '#features' },
  { label: 'Data Intelligence', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const toggleMenu = () => setMenuOpen(prev => !prev);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="banner">
      <div className="container navbar__inner">
        {/* Logo */}
        <a href="#top" className="navbar__logo" aria-label="Armory home">
          <ArmoryLogo />
          <span className="navbar__logo-text">armory</span>
        </a>

        {/* Desktop nav */}
        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a href="#pricing" className="navbar__cta" aria-label="Get started with Armory">
          Get Started
        </a>

        {/* Mobile hamburger */}
        <button
          className="navbar__hamburger"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu */}
      <nav
        id="mobile-menu"
        className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map(link => (
          <a
            key={link.label}
            href={link.href}
            className="navbar__mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            <BoltIcon size={14} color="var(--forsythia)" />
            {link.label}
          </a>
        ))}
        <a href="#pricing" className="navbar__mobile-cta" onClick={() => setMenuOpen(false)}>
          Get Started
        </a>
      </nav>
    </header>
  );
}
