import React from "react";
import "../Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span>Olivia</span>
        </div>

        <div className="footer-columns">
          <div className="footer-column footer-col-pages">
            <h4 className="footer-title">Pages</h4>
            <span className="footer-link">Home</span>
            <span className="footer-link">Subscribe</span>
            <span className="footer-link">404</span>
          </div>

          <div className="footer-column footer-col-categories">
            <h4 className="footer-title">Categories</h4>
            <span className="footer-link">All</span>
            <span className="footer-link">Entrepreneurship</span>
            <span className="footer-link">Creator</span>
            <span className="footer-link">Tech</span>
          </div>

          <div className="footer-column footer-col-contact">
            <h4 className="footer-title">Contact</h4>
            <span className="footer-link">X / Twitter</span>
            <span className="footer-link">Linkedin</span>
            <span className="footer-link">Email us</span>
          </div>

          <div className="footer-column footer-col-other">
            <h4 className="footer-title">Other</h4>
            <span className="footer-link">Buy Templet</span>
            <span className="footer-link">More Templets</span>
            <span className="footer-link">Email us</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
