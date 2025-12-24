import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Olivia</h1>
        </div>
        <nav className="main-nav">
          <ul>
            <li>
              <a href="/" className="active">
                All
              </a>
            </li>
            <li>
              <a href="/">Enterpreneurship</a>
            </li>
            <li>
              <a href="/">Creator</a>
            </li>
            <li>
              <a href="/">Tech</a>
            </li>
            <li>
              <a href="/" className="subscribe-btn">
                Subscribe
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
