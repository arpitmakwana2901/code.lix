import React from 'react';
import { ArrowRight } from 'lucide-react';
import HeroBg from '../assets/hero-bg.png';
import InstamartLogo from '../assets/instamart-logo.png';
import AmazonLogo from '../assets/amazon-logo.png';
import './Hero.css';

const Hero = () => {
  return (
    <>
      <section className="hero">
        {/* Background Image */}
        <div className="hero__bg-container">
          <img 
            src={HeroBg} 
            alt="Organic Period Care Products" 
            className="hero__bg-image"
          />
        </div>

        {/* Content Overlay */}
        <div className="hero__content-wrapper">
          <div className="hero__text-content">
            <h1 className="hero__title">
              Organic <br />
              Period Care
            </h1>
            
            <p className="hero__subtitle">
              Sustainable period care to make your period lighter, shorter and less painful.
            </p>

            <button className="hero__cta-btn">
              Explore More
            </button>
          </div>
        </div>
      </section>

      {/* Available On Section - Below Hero Image */}
      <div className="hero__partners-section">
        <h3 className="hero__partners-title">Also Available On</h3>
        <p className="hero__partners-subtitle">Shop your comfort, wherever you like.</p>
        
        <div className="hero__partners-logos">
          <img src={InstamartLogo} alt="Swiggy Instamart" className="hero__partner-logo h-12" />
          <img src={AmazonLogo} alt="Amazon" className="hero__partner-logo h-8" />
          <span className="hero__partner-text font-serif text-3xl font-bold italic">TATA 1mg</span>
        </div>
      </div>
    </>
  );
};

export default Hero;
