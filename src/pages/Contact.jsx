import "./Contact.css";

import React, { useState } from "react";
import { trackEvent, trackInteraction } from "../utils/gtm";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Track form submission
    trackEvent("form_submit", {
      form_name: "contact_form",
      form_id: "contact-us",
      has_name: !!formData.name,
      has_email: !!formData.email,
      has_subject: !!formData.subject,
      has_message: !!formData.message,
    });

    // Track interaction
    trackInteraction("form", "Contact Form Submission", "submit");

    // Handle form submission (you would typically send this to a server)
    alert("Thank you for your message! We'll get back to you soon.");

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const handlePhoneClick = () => {
    trackInteraction("link", "Phone Number", "click");
  };

  const handleEmailClick = () => {
    trackInteraction("link", "Email Address", "click");
  };

  return (
    <div className="page">
      <div className="page-content">
        <h1>Contact Us</h1>

        <div className="contact-intro">
          <p>
            We'd love to hear from you! Whether you have questions about our
            privacy practices, need support, or want to provide feedback, we're
            here to help.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h2>Get In Touch</h2>

            <div className="contact-method">
              <h3>📧 Email</h3>
              <a href="mailto:info@example.com" onClick={handleEmailClick}>
                info@example.com
              </a>
            </div>

            <div className="contact-method">
              <h3>📞 Phone</h3>
              <a href="tel:+1234567890" onClick={handlePhoneClick}>
                +1 (234) 567-890
              </a>
            </div>

            <div className="contact-method">
              <h3>🕐 Business Hours</h3>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday - Sunday: Closed</p>
            </div>

            <div className="contact-method">
              <h3>🏢 Address</h3>
              <p>
                123 Privacy Street
                <br />
                Data Protection City, DP 12345
              </p>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Send us a Message</h2>

            <form
              onSubmit={handleSubmit}
              className="contact-form"
              id="contact-us"
            >
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-button">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="privacy-notice">
          <h3>Privacy Notice</h3>
          <p>
            The information you provide will be used solely to respond to your
            inquiry. We respect your privacy and will not share your information
            with third parties. Your data is processed in accordance with our
            consent preferences you've set.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
