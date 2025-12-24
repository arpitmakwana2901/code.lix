import React from 'react';
import { Leaf, Recycle, ShieldCheck, Feather, Wind, Droplet, FlaskConical, Sparkles } from 'lucide-react';
import BannerImage from '../assets/banner-girls.jpg';
import './Banner.css';

const Banner = () => {
  return (
    <section className="banner">
      <div className="banner__header">
        <h2 className="banner__title">Soft. Safe. Sustainable.</h2>
        <p className="banner__description">
          At Amara, we're redefining period care with products that are gentle on your body and kind to the Earth. Our pads are designed to keep you safe, comfortable, and confident—all while supporting a healthier planet.
        </p>
      </div>

      <div className="banner__content">
        {/* Left Column Icons */}
        <div className="banner__features banner__features--left">
          <div className="feature-item">
            <div className="feature-item__icon-wrapper">
              <Leaf className="feature-item__icon" strokeWidth={1.5} />
            </div>
            <span className="feature-item__label">100% Organic</span>
          </div>
          <div className="feature-item">
            <div className="feature-item__icon-wrapper">
              <Recycle className="feature-item__icon" strokeWidth={1.5} />
            </div>
            <span className="feature-item__label">Eco-Friendly</span>
          </div>
          <div className="feature-item">
            <div className="feature-item__icon-wrapper">
              <ShieldCheck className="feature-item__icon" strokeWidth={1.5} />
            </div>
            <span className="feature-item__label">Safe & Gentle</span>
          </div>
          <div className="feature-item">
            <div className="feature-item__icon-wrapper">
              <Feather className="feature-item__icon" strokeWidth={1.5} />
            </div>
            <span className="feature-item__label">Sustainable Flow</span>
          </div>
        </div>

        {/* Center Image */}
        <div className="banner__image-container">
          <img src={BannerImage} alt="Group of women holding Amara products" className="banner__image" />
          <div className="banner__brand-overlay">
            <span className="banner__brand-text">AMĀRA</span>
            <span className="banner__brand-subtext">Organic Period Care</span>
          </div>
        </div>

        {/* Right Column Icons */}
        <div className="banner__features banner__features--right">
          <div className="feature-item">
            <div className="feature-item__icon-wrapper">
              <Wind className="feature-item__icon" strokeWidth={1.5} />
            </div>
            <span className="feature-item__label">Breathable</span>
          </div>
          <div className="feature-item">
            <div className="feature-item__icon-wrapper">
              <Droplet className="feature-item__icon" strokeWidth={1.5} />
            </div>
            <span className="feature-item__label">Leakproof</span>
          </div>
          <div className="feature-item">
            <div className="feature-item__icon-wrapper">
              <FlaskConical className="feature-item__icon" strokeWidth={1.5} />
            </div>
            <span className="feature-item__label">No Toxic Chemicals</span>
          </div>
          <div className="feature-item">
            <div className="feature-item__icon-wrapper">
              <Sparkles className="feature-item__icon" strokeWidth={1.5} />
            </div>
            <span className="feature-item__label">Super Absorbent</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
