import React from "react";
import "../MiddleSection.css";
const MiddleSection = () => {
  return (
    <section className="newsletter-section">
      <div className="newsletter-inner">
        <h2 className="newsletter-heading">
          A monthly post delivered
          <br />
          straight to your inbox
        </h2>

        <div>
          {" "}
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Your Email"
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-button">
              Submit <span className="newsletter-arrow">→</span>
            </button>
          </form>
        </div>

        <p className="newsletter-subtext">Zero spam, just the good stuff</p>
      </div>
    </section>
  );
};

export default MiddleSection;
