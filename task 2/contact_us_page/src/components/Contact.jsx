import React from 'react';
import './Contact.css';
import productHero from '../assets/contact-hero.jpg';

const Contact = () => {
  return (
    <div className="contact-container">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero__image">
          <img src={productHero} alt="Amara Product" />
        </div>
        <div className="contact-hero__info-box">
          <div className="info-box-content">
            <h2>Join Our Organic Circle</h2>
            <p className="info-box-description">
              Become part of the Amāra family. From exclusive deals to eco-friendly 
              care tips, we share it all with our community first. Together, let's make 
              healthier and more sustainable choices one step at a time.
            </p>
            <div className="info-box-divider"></div>
            <div className="info-box-details">
              <p>Phone: +91 99991 22290</p>
              <p>Email: info@amaraorganic.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="contact-form-section">
        <h2 className="form-title">Get In Touch</h2>
        <form className="contact-form">
          <div className="form-group">
            <input type="text" placeholder="Name*" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Email*" required />
          </div>
          <div className="form-group">
            <input type="tel" placeholder="Phone Number*" required />
          </div>
          <div className="form-group">
            <textarea placeholder="Write a message*" rows="5" required></textarea>
          </div>
          <button type="submit" className="submit-btn">Send</button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
