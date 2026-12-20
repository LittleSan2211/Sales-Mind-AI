import React from 'react';
import { Link } from 'react-router';
import '../style/local/NavBar.css';
// import '../style/global/global.css';
// import '../style/global/variables.css';

export const NavBar: React.FC = () => {
  return (
    <div className="l-navbar">
      <nav>
        <div className="l-navbar-heading">
          <h1>SalesMind AI</h1>
        </div>

        <div className="l-navbar-links">
          <a href="#features" className="l-navbar-link">
            Features
          </a>
          <a href="#how-it-works" className="l-navbar-link">
            How it Works
          </a>
          <a href="#pricing" className="l-navbar-link">
            Pricing
          </a>
        </div>

        <div className="l-navbar-actions">
          <button className="g-btn l-navbar-btn">
            <Link to="/auth/login">Log in</Link>
          </button>

          <button className="g-btn g-btn-primary l-navbar-btn">
            <Link to="/auth/register">Get Started</Link>
          </button>
        </div>
      </nav>
    </div>
  );
};