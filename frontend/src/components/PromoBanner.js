import React from 'react';
import './PromoBanner.css';

const PromoBanner = () => {
  return (
    <section className="promo-banner">
      <div className="promo-content">
        <h2 className="promo-title">Hyperlume Festival Drop</h2>
        <p className="promo-text">
          Unlock 20% off flagship mirrorless bodies and receive complimentary quantum-calibrated
          lens tuning with every order. Exclusively for Luminary members until midnight Sunday.
        </p>
        <div className="promo-actions">
          <button className="promo-btn">Activate Offer</button>
          <button className="promo-btn promo-btn-alt">View Membership Tiers</button>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;

