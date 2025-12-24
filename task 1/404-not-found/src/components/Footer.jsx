import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Olivia</h2>
        </div>
        
        <div className="footer-grid">
          <div className="footer-column">
            <h3 className="footer-heading">Pages</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/">Subscribe</a></li>
              <li><a href="/">404</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-heading">Categories</h3>
            <ul>
              <li><a href="/">All</a></li>
              <li><a href="/">Enterpreneurship</a></li>
              <li><a href="/">Creator</a></li>
              <li><a href="/">Tech</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-heading">Contact</h3>
            <ul>
              <li><a href="/">X (Twitter)</a></li>
              <li><a href="/">LinkedIn</a></li>
              <li><a href="/">Email us</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-heading">Other</h3>
            <ul>
              <li><a href="/">Buy Template</a></li>
              <li><a href="/">More Templates</a></li>
              <li><a href="/">Email us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Olivia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;