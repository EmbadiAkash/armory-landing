import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      {/* Skip to main content — accessibility */}
      <a href="#main-content" className="sr-only" style={{
        position: 'fixed', top: '1rem', left: '1rem',
        background: 'var(--forsythia)', color: 'var(--oceanic-noir)',
        padding: '0.5rem 1rem', borderRadius: '4px', zIndex: 999,
        transform: 'translateY(-200%)', transition: 'transform 0.2s',
      }}
        onFocus={e => e.target.style.transform = 'translateY(0)'}
        onBlur={e => e.target.style.transform = 'translateY(-200%)'}
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Features />
        <Testimonials />
        <Pricing />
      </main>

      <Footer />
    </>
  );
}
