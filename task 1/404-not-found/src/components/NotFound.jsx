import React from 'react';
import './NotFound.css';

function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-container">
        <div className="error-code">404 found</div>
        <h1 className="error-title">Page not found</h1>
        <p className="error-description">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <a href="/" className="home-btn">Go Home</a>
      </div>
    </main>
  );
}

export default NotFound;