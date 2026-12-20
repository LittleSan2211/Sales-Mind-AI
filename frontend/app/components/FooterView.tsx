import React from 'react';

import '../style/local/FooterView.css';
export const FooterView: React.FC = () => {
  return (
    <footer className="l-footer">
      <div className="l-footer-content">
        <p className="l-footer-copyright">
          © 2026 SalesMind AI. All rights reserved.
        </p>

        <div className="l-footer-links">
          <a href="#" className="l-footer-link">
            Privacy Policy
          </a>
          <a href="#" className="l-footer-link">
            Terms of Service
          </a>
          <a href="#" className="l-footer-link">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};