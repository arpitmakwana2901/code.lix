import React from 'react';
import { ShoppingCart, User, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar__logo">
        <h1 className="navbar__title">AMĀRA</h1>
      </div>

      {/* Desktop Navigation */}
      <div className="navbar__links">
        <a href="#" className="navbar__link">SHOP</a>
        <a href="#" className="navbar__link">ABOUT</a>
        <a href="#" className="navbar__link">BLOG</a>
        <a href="#" className="navbar__link">CONTACT</a>
      </div>

      {/* Right Actions */}
      <div className="navbar__actions">
        <a href="#" className="navbar__login">
          <User className="w-5 h-5" strokeWidth={1.5} />
          <span>LOGIN / REGISTER</span>
        </a>
        <button className="navbar__cart-btn">
          <ShoppingCart className="w-5 h-5" strokeWidth={1.2} />
        </button>
      </div>

      {/* Mobile Menu Icon */}
      <div className="navbar__mobile-menu">
        <Menu className="w-6 h-6" color="#0F2137" />
      </div>
    </nav>
  );
};

export default Navbar;
