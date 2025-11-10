import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    setEmail('');
  };

  const footerLinks = {
    shop: [
      { name: 'Cameras', link: '#' },
      { name: 'Lenses', link: '#' },
      { name: 'Accessories', link: '#' },
      { name: 'Brands', link: '#' }
    ],
    support: [
      { name: 'Contact Us', link: '#' },
      { name: 'Shipping Info', link: '#' },
      { name: 'Returns', link: '#' },
      { name: 'FAQ', link: '#' }
    ],
    company: [
      { name: 'About Us', link: '#' },
      { name: 'Careers', link: '#' },
      { name: 'Blog', link: '#' },
      { name: 'Press', link: '#' }
    ]
  };

  const socialMedia = [
    { name: 'Facebook', icon: '📘', link: '#' },
    { name: 'Instagram', icon: '📷', link: '#' },
    { name: 'Twitter', icon: '🐦', link: '#' },
    { name: 'YouTube', icon: '▶️', link: '#' }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Shop</h3>
            <ul className="footer-links">
              {footerLinks.shop.map((link, index) => (
                <li key={index}>
                  <a href={link.link}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Support</h3>
            <ul className="footer-links">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href={link.link}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Company</h3>
            <ul className="footer-links">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.link}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section newsletter-section">
            <h3 className="footer-title">Newsletter</h3>
            <p className="newsletter-text">Subscribe to get updates on new products and special offers.</p>
            <form onSubmit={handleSubmit} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">Subscribe</button>
            </form>
            <div className="social-media">
              {socialMedia.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="social-link"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Camera Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

