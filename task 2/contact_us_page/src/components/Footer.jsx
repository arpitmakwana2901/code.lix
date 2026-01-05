import React from 'react';
import { Instagram, Linkedin, ArrowUpRight, ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Navigation Bar */}
      <div className="footer__top-bar">
        <div className="footer__logo">AMĀRA</div>
        <nav className="footer__nav">
          <a href="#" className="footer__nav-link">Home</a>
          <a href="#" className="footer__nav-link">Shop</a>
          <a href="#" className="footer__nav-link">About</a>
          <a href="#" className="footer__nav-link">Contact</a>
          <a href="#" className="footer__nav-link">Policy</a>
        </nav>
      </div>

      <div className="footer__divider"></div>

      {/* Connect Banner Section */}
      <div className="footer__connect-section">
        <div className="footer__connect-header">
          <span className="footer__connect-label">INTERESTED IN LEARNING MORE?</span>
          <div className="footer__socials">
            <Instagram size={20} />
            <Linkedin size={20} />
          </div>
        </div>
        <div className="footer__cta-wrapper">
          <h2 className="footer__cta-text">Connect with us</h2>
          <ArrowUpRight size={48} strokeWidth={1.5} className="footer__cta-arrow" />
        </div>
      </div>

      <div className="footer__divider"></div>

      {/* Main Content Grid */}
      <div className="footer__main-grid">
        {/* Brand Column */}
        <div className="footer__brand-col">
          <div className="footer__big-a">Ā</div>
          <p className="footer__brand-text">
            From comfort to sustainability, every AMĀRA product is crafted with love, care, and responsibility.
          </p>
        </div>

        {/* Contact Column */}
        <div className="footer__contact-col">
          <h3 className="footer__col-title">Contact</h3>
          <div className="footer__contact-list">
            <div className="footer__contact-item">
              <span>info@amaraorganic.com</span>
              <ArrowRight size={16} />
            </div>
            <div className="footer__contact-item">
              <span>+91 99991 22290</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>

        {/* Stay in Touch Column */}
        <div className="footer__touch-col">
          <h3 className="footer__col-title">Stay in touch</h3>
          <div className="footer__input-wrapper">
            <input type="text" placeholder="Enter your name" className="footer__input" />
            <ArrowRight size={16} className="footer__input-arrow" />
          </div>
        </div>
      </div>

      <div className="footer__divider"></div>

      {/* Bottom Bar */}
      <div className="footer__bottom-bar">
        <span className="footer__copyright">©2025 Aamara All rights reserved.</span>
        <span className="footer__powered">Powered By Codelix IT Solutions Pvt. Ltd.</span>
      </div>
    </footer>
  );
};

export default Footer;
