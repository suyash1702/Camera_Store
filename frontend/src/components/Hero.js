import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <span className="hero-kicker">Next-Gen Camera Hub</span>
        <h1 className="hero-title">
          Capture <span>Life's Perfect Moments</span>
        </h1>
        <p className="hero-tagline">
          Discover professional photography ecosystems with curated pro kits, future-ready lenses,
          and immersive experiences designed for creators who refuse to settle.
        </p>
        <div className="hero-actions">
          <button className="hero-cta hero-cta-primary">Shop Now</button>
          <button className="hero-cta hero-cta-secondary">Explore Collections</button>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-value">500+</span>
            <span className="hero-stat-label">Pro Gear Options</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">24/7</span>
            <span className="hero-stat-label">Expert Concierge</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">Ultra</span>
            <span className="hero-stat-label">AI-Assisted Pairing</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

