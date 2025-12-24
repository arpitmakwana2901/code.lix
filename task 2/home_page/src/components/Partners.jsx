import React from 'react';
import { ChevronRight } from 'lucide-react';
import ConsciousImage from '../assets/conscious-comfort.png';
import GrowImage from '../assets/partner-grow.jpg';
import './Partners.css';

const Partners = () => {
  return (
    <div className="partners-wrapper">
      {/* Section 1: Conscious Comfort */}
      <section className="partners">
        <div className="partners__container">
          <div className="partners__image-wrapper">
            <img src={ConsciousImage} alt="Woman holding Amara product" className="partners__image" />
          </div>
          <div className="partners__content">
            <h2 className="partners__title">Conscious Comfort</h2>
            <p className="partners__text">
              AMĀRA Organic period care is made by Indian women to truly understand what women here need. 
              Our pads are made with 100% organic cotton, so they feel soft, breathable, and safe on sensitive skin. 
              They're designed for India's climate, with antibacterial protection and eco-friendly materials—giving 
              you comfort, safety, and care you can trust every month.
            </p>
            <a href="#" className="partners__link">
              Explore AMĀRA <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Grow with Us */}
      <section className="partners-grow">
        <div className="partners-grow__container">
          <div className="partners-grow__image-wrapper">
            <div className="partners-grow__image-circle">
               <img src={GrowImage} alt="Partner with Amara" className="partners-grow__image" />
            </div>
          </div>
          <div className="partners-grow__content">
            <h2 className="partners-grow__title">Partner with Amara, <br/>Grow with Us</h2>
            <p className="partners-grow__text">
              Join hands with Amara and bring sustainable care to every doorstep.
            </p>
            <button className="partners-grow__btn">
              Contact us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
