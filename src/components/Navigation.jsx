import "./Navigation.css";

import { Link, useLocation } from "react-router-dom";

import React from "react";
import { trackNavigation } from "../utils/gtm";

const Navigation = () => {
  const location = useLocation();

  const handleNavClick = (toPage) => {
    const fromPage = location.pathname;
    trackNavigation(fromPage, toPage);
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={() => handleNavClick("/")}>
          My Website
        </Link>

        <ul className="nav-links">
          <li>
            <Link
              to="/"
              className={location.pathname === "/" ? "active" : ""}
              onClick={() => handleNavClick("/")}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={location.pathname === "/about" ? "active" : ""}
              onClick={() => handleNavClick("/about")}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={location.pathname === "/contact" ? "active" : ""}
              onClick={() => handleNavClick("/contact")}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
