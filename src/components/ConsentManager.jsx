import "./ConsentManager.css";

import {
  CONSENT_TYPES,
  clearConsent,
  denyAllConsent,
  denyConsent,
  getGrantedConsent,
  grantAllConsent,
  grantConsent,
} from "../utils/consent";
import React, { useEffect, useState } from "react";

const ConsentManager = ({ isOpen, onClose }) => {
  const [currentConsents, setCurrentConsents] = useState([]);
  const [selectedConsents, setSelectedConsents] = useState({
    [CONSENT_TYPES.ANALYTICS]: false,
    [CONSENT_TYPES.ADVERTISING]: false,
    [CONSENT_TYPES.AD_USER_DATA]: false,
    [CONSENT_TYPES.AD_PERSONALIZATION]: false,
    [CONSENT_TYPES.FUNCTIONALITY]: false,
    [CONSENT_TYPES.PERSONALIZATION]: false,
  });

  useEffect(() => {
    if (isOpen) {
      const granted = getGrantedConsent();
      setCurrentConsents(granted);

      // Initialize selected consents based on current state
      const initialSelection = {
        [CONSENT_TYPES.ANALYTICS]: granted.includes(CONSENT_TYPES.ANALYTICS),
        [CONSENT_TYPES.ADVERTISING]: granted.includes(
          CONSENT_TYPES.ADVERTISING
        ),
        [CONSENT_TYPES.AD_USER_DATA]: granted.includes(
          CONSENT_TYPES.AD_USER_DATA
        ),
        [CONSENT_TYPES.AD_PERSONALIZATION]: granted.includes(
          CONSENT_TYPES.AD_PERSONALIZATION
        ),
        [CONSENT_TYPES.FUNCTIONALITY]: granted.includes(
          CONSENT_TYPES.FUNCTIONALITY
        ),
        [CONSENT_TYPES.PERSONALIZATION]: granted.includes(
          CONSENT_TYPES.PERSONALIZATION
        ),
      };
      setSelectedConsents(initialSelection);
    }
  }, [isOpen]);

  const handleConsentChange = (consentType, granted) => {
    setSelectedConsents((prev) => ({
      ...prev,
      [consentType]: granted,
    }));
  };

  const handleSaveChanges = () => {
    const grantedTypes = Object.entries(selectedConsents)
      .filter(([, granted]) => granted)
      .map(([type]) => type);

    const deniedTypes = Object.entries(selectedConsents)
      .filter(([, granted]) => !granted)
      .map(([type]) => type);

    // Clear existing consent first
    clearConsent();

    // Apply new consent settings
    if (grantedTypes.length > 0) {
      grantConsent(grantedTypes);
    }
    if (deniedTypes.length > 0) {
      denyConsent(deniedTypes);
    }

    onClose();

    // Reload page to apply new consent settings
    window.location.reload();
  };

  const handleAcceptAll = () => {
    clearConsent();
    grantAllConsent();
    onClose();
    window.location.reload();
  };

  const handleRejectAll = () => {
    clearConsent();
    denyAllConsent();
    onClose();
    window.location.reload();
  };

  if (!isOpen) return null;

  const consentLabels = {
    [CONSENT_TYPES.ANALYTICS]: {
      title: "Analytics Cookies",
      description:
        "Help us understand how visitors interact with our website by collecting and reporting information anonymously.",
    },
    [CONSENT_TYPES.ADVERTISING]: {
      title: "Advertising Cookies",
      description:
        "Used to deliver relevant advertisements and track ad campaign performance.",
    },
    [CONSENT_TYPES.AD_USER_DATA]: {
      title: "Ad User Data",
      description:
        "Allows sharing user data with advertising platforms for personalized ads.",
    },
    [CONSENT_TYPES.AD_PERSONALIZATION]: {
      title: "Ad Personalization",
      description:
        "Enables personalized advertising based on user behavior and preferences.",
    },
    [CONSENT_TYPES.FUNCTIONALITY]: {
      title: "Functionality Cookies",
      description:
        "Enable enhanced functionality and personalization, such as videos and live chats.",
    },
    [CONSENT_TYPES.PERSONALIZATION]: {
      title: "Personalization Cookies",
      description:
        "Remember your preferences and settings to provide a customized experience.",
    },
  };

  return (
    <div className="consent-manager-overlay">
      <div className="consent-manager">
        <div className="consent-manager-header">
          <h2>Manage Cookie Preferences</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="consent-manager-content">
          <div className="current-status">
            <h3>Current Status</h3>
            <p>
              You currently have <strong>{currentConsents.length}</strong> out
              of <strong>{Object.keys(selectedConsents).length}</strong> cookie
              categories enabled.
            </p>
          </div>

          <div className="consent-categories">
            <div className="essential-category">
              <h4>🔒 Essential Cookies (Always Active)</h4>
              <p>
                These cookies are necessary for the website to function and
                cannot be switched off. They are usually only set in response to
                actions made by you which amount to a request for services.
              </p>
            </div>

            {Object.entries(consentLabels).map(
              ([consentType, { title, description }]) => (
                <div key={consentType} className="consent-category">
                  <div className="category-header">
                    <label className="category-toggle">
                      <input
                        type="checkbox"
                        checked={selectedConsents[consentType]}
                        onChange={(e) =>
                          handleConsentChange(consentType, e.target.checked)
                        }
                      />
                      <span className="toggle-switch"></span>
                      <strong>{title}</strong>
                    </label>
                  </div>
                  <p className="category-description">{description}</p>
                </div>
              )
            )}
          </div>

          <div className="consent-manager-actions">
            <div className="action-group">
              <button className="btn-reject-all" onClick={handleRejectAll}>
                Reject All
              </button>
              <button className="btn-accept-all" onClick={handleAcceptAll}>
                Accept All
              </button>
            </div>
            <button className="btn-save-changes" onClick={handleSaveChanges}>
              Save My Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsentManager;
