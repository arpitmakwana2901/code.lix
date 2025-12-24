import React from "react";
import "./blogPage.css";

const Header = () => {
  return (
    <>
      <header className="bp-header">
        <div className="bp-container bp-header__inner">
          <div className="bp-brand">Olivia</div>

          <nav className="bp-nav" aria-label="Primary">
            <a className="bp-nav__link" href="#">
              Experiences
            </a>
            <a className="bp-nav__link" href="#">
              Articles
            </a>
            <a className="bp-nav__link" href="#">
              About
            </a>
          </nav>

          <div className="bp-header__actions">
            <button className="bp-btn bp-btn--ghost" type="button">
              Subscribe
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
