import "./Footer.css";

import React, { useState } from "react";

import ConsentManager from "./ConsentManager";

const Footer = () => {
  const [showConsentManager, setShowConsentManager] = useState(false);

  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Privacy & Cookies</h4>
            <button
              className="consent-link"
              onClick={() => setShowConsentManager(true)}
            >
              🍪 Manage Cookie Preferences
            </button>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: info@example.com</p>
            <p>Phone: +1 (234) 567-890</p>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <p>Stay connected for updates</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 My Website. All rights reserved.</p>
        </div>
      </footer>

      <ConsentManager
        isOpen={showConsentManager}
        onClose={() => setShowConsentManager(false)}
      />
    </>
  );
};

export default Footer;
