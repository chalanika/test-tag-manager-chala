import "./About.css";

import React from "react";
import { trackInteraction } from "../utils/gtm";

const About = () => {
  const handleLearnMoreClick = () => {
    trackInteraction("button", "Learn More About Our Mission", "click");
  };

  const handleContactClick = () => {
    trackInteraction("link", "Contact Us from About", "click");
  };

  return (
    <div className="page">
      <div className="page-content">
        <h1>About Us</h1>

        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            We are a technology company focused on creating innovative solutions
            that respect user privacy and data protection. Our implementation of
            Google Consent Mode v2 demonstrates our commitment to transparency
            and user control over their data.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            To provide excellent user experiences while maintaining the highest
            standards of privacy and data protection. We believe in giving users
            full control over their data and being transparent about how we use
            it.
          </p>

          <button className="cta-button" onClick={handleLearnMoreClick}>
            Learn More About Our Mission
          </button>
        </div>

        <div className="about-section">
          <h2>Privacy First Approach</h2>
          <p>Our website uses Google Consent Mode v2, which means:</p>
          <ul>
            <li>No cookies are set without your explicit consent</li>
            <li>You can choose which types of tracking to allow</li>
            <li>Your preferences are respected and stored locally</li>
            <li>You can change your mind at any time</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Get In Touch</h2>
          <p>
            Have questions about our privacy practices or want to learn more?
            <a
              href="/contact"
              onClick={handleContactClick}
              className="inline-link"
            >
              {" "}
              Contact us today
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
