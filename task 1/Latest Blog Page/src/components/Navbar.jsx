import React, { useState } from "react";
import "../Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-1">
      <header className="navbar">
        <div className="navbar-brand">
          <span className="brand-name">Olivia</span>
        </div>

        <nav className="navbar-nav">
          <div className="nav-links">
            <a href="#">All</a>
            <a href="#">Entrepreneurship</a>
            <a href="#">Creator</a>
            <a href="#">Tech</a>
          </div>

          <button className="subscribe-btn">Subscribe</button>
        </nav>

        <div className="menu" onClick={() => setIsOpen(!isOpen)}>
          <i className="fa-solid fa-bars"></i>
        </div>
      </header>

      {isOpen && (
        <div className="mobile-links">
          <a href="#">All</a>
          <a href="#">Entrepreneurship</a>
          <a href="#">Creator</a>
          <a href="#">Tech</a>
          <button className="subscribe-btn mobile-btn">Subscribe</button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
