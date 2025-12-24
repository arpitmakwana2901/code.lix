import React, { useState } from 'react';

const Navigation = () => {
  const [activeTab, setActiveTab] = useState('All');

  const navItems = ['All', 'Enterpreneurship', 'Creator', 'Tech', 'Subscribe'];

  return (
    <nav className="navigation">
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item} className="nav-item">
            <button
              className={`nav-button ${activeTab === item ? 'active' : ''}`}
              onClick={() => setActiveTab(item)}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;