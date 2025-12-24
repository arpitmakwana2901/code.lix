import React from 'react';
import Newsletter from './Newsletter';

const Hero = () => {
  return (
    <div className="hero">
      <h2 className="hero-title">
        A monthly post delivered straight to your inbox
      </h2>
      <p className="hero-subtitle">
        Join our community of curious minds and get exclusive insights into 
        technology, people, and culture delivered straight to your email.
      </p>
      <Newsletter />
      <p className="hero-note">Zero spam, just the good stuff</p>
    </div>
  );
};

export default Hero;