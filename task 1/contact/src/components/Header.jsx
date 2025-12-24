import React from "react";
import Navigation from "./Navigation";

const Header = () => {
  return (
    <header className="header">
      <div className="header-top">
        <h1 className="logo"># Olivia</h1>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;
