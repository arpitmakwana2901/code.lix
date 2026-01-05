import React from "react";
import "./Navbar.css";
import { ShoppingCart, User, Menu } from "lucide-react";
const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Mobile Menu Icon */}
      <div className="navbar__mobile-menu">
        <Menu className="w-6 h-6" color="var(--color-amara-navy)" />
      </div>

      {/* Logo */}
      <div className="navbar__logo">
        <h1 className="navbar__title">AMĀRA</h1>
      </div>

      {/* Desktop Navigation */}
      <div className="navbar__links">
        <a href="#" className="navbar__link">
          HOME
        </a>
        <a href="#" className="navbar__link">
          SHOP
        </a>
        <a href="#" className="navbar__link">
          ABOUT
        </a>
        <a href="#" className="navbar__link">
          CONTACT
        </a>
      </div>

      {/* Right Actions */}
      <div className="navbar__actions">
        <a href="#" className="navbar__login">
          <User className="w-4 h-4" />
          <span>LOGIN / REGISTER</span>
        </a>
        <button className="navbar__cart-btn">
          <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
