import React from 'react';
import './SEOSection.css';

const SEOSection = () => {
  return (
    <section className="seo-section">
      <div className="container">
        <div className="seo-content">
          <div className="seo-text">
            <h2 className="seo-title">Intelligent Systems For Visionary Creators</h2>
            <p className="seo-description">
              Our studio-grade inventory fuses engineered optics with adaptive AI, giving you
              cinematic clarity from capture to grading. Each configuration is profiled in-house,
              so you can move from concept to gallery-ready output without second-guessing your gear.
            </p>
            <div className="seo-points">
              <div className="seo-point">
                <span className="seo-point-indicator"></span>
                Calibrated lens ecosystems tuned for 16K native color pipelines
              </div>
              <div className="seo-point">
                <span className="seo-point-indicator"></span>
                Quantum-stabilized gimbals and rigs for cinematic motion control
              </div>
              <div className="seo-point">
                <span className="seo-point-indicator"></span>
                AI-assisted gear pairing powered by real-time shooting telemetry
              </div>
            </div>
          </div>
          <div className="seo-image">
            <img
              src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1200&q=80&auto=format&fit=crop"
              alt="Professional photography equipment"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SEOSection;

