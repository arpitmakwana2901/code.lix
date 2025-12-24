import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column">
          <h3 className="footer-title"># Olivia</h3>
        </div>
        
        <div className="footer-columns">
          <div className="footer-column">
            <h4 className="column-title">Pages</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/subscribe">Subscribe</a></li>
              <li><a href="/404">404</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4 className="column-title">Categories</h4>
            <ul className="footer-links">
              <li><a href="/all">All</a></li>
              <li><a href="/entrepreneurship">Entrepreneurship</a></li>
              <li><a href="/creator">Creator</a></li>
              <li><a href="/tech">Tech</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4 className="column-title">Contact</h4>
            <ul className="footer-links">
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">X (Twitter)</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="mailto:contact@olivia.com">Email us</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4 className="column-title">Other</h4>
            <ul className="footer-links">
              <li><a href="/buy-template">Buy Template</a></li>
              <li><a href="/more-templates">More Templates</a></li>
              <li><a href="mailto:support@olivia.com">Email us</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;