import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription here
    console.log('Subscribed with email:', email);
    setEmail('');
    alert('Thank you for subscribing!');
  };

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <div className="email-input-wrapper">
        <input
          type="email"
          placeholder="Your Email"
          className="email-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="submit-button">
          Submit →
        </button>
      </div>
    </form>
  );
};

export default Newsletter;