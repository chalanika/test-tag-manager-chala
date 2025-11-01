import "./ConsentBanner.css";

import {
  CONSENT_TYPES,
  denyAllConsent,
  denyConsent,
  grantAllConsent,
  grantConsent,
  shouldShowConsentBanner,
} from "../utils/consent";
import React, { useEffect, useState } from "react";

const ConsentBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedConsents, setSelectedConsents] = useState({
    [CONSENT_TYPES.ANALYTICS]: false,
    [CONSENT_TYPES.ADVERTISING]: false,
    [CONSENT_TYPES.AD_USER_DATA]: false,
    [CONSENT_TYPES.AD_PERSONALIZATION]: false,
    [CONSENT_TYPES.FUNCTIONALITY]: false,
    [CONSENT_TYPES.PERSONALIZATION]: false,
  });

  useEffect(() => {
    setShowBanner(shouldShowConsentBanner());
  }, []);

  const handleAcceptAll = () => {
    grantAllConsent();
    setShowBanner(false);
  };

  const handleRejectAll = () => {
    denyAllConsent();
    setShowBanner(false);
  };

  const handleSavePreferences = () => {
    const grantedTypes = Object.entries(selectedConsents)
      .filter(([, granted]) => granted)
      .map(([type]) => type);

    const deniedTypes = Object.entries(selectedConsents)
      .filter(([, granted]) => !granted)
      .map(([type]) => type);

    if (grantedTypes.length > 0) {
      grantConsent(grantedTypes);
    }
    if (deniedTypes.length > 0) {
      denyConsent(deniedTypes);
    }

    setShowBanner(false);
  };

  const handleConsentChange = (consentType, granted) => {
    setSelectedConsents((prev) => ({
      ...prev,
      [consentType]: granted,
    }));
  };

  if (!showBanner) return null;

  return (
    <div className="consent-banner">
      <div className="consent-content">
        <div className="consent-header">
          <h3>🍪 Cookie Consent</h3>
          <p>
            We use cookies to enhance your browsing experience, serve
            personalized ads or content, and analyze our traffic. By clicking
            "Accept All", you consent to our use of cookies.
          </p>
        </div>

        {showDetails && (
          <div className="consent-details">
            <div className="consent-category">
              <label>
                <input
                  type="checkbox"
                  checked={selectedConsents[CONSENT_TYPES.ANALYTICS]}
                  onChange={(e) =>
                    handleConsentChange(
                      CONSENT_TYPES.ANALYTICS,
                      e.target.checked
                    )
                  }
                />
                <strong>Analytics Cookies</strong>
                <span>
                  Help us understand how visitors interact with our website
                </span>
              </label>
            </div>

            <div className="consent-category">
              <label>
                <input
                  type="checkbox"
                  checked={selectedConsents[CONSENT_TYPES.ADVERTISING]}
                  onChange={(e) =>
                    handleConsentChange(
                      CONSENT_TYPES.ADVERTISING,
                      e.target.checked
                    )
                  }
                />
                <strong>Advertising Cookies</strong>
                <span>Used to deliver relevant advertisements</span>
              </label>
            </div>

            <div className="consent-category">
              <label>
                <input
                  type="checkbox"
                  checked={selectedConsents[CONSENT_TYPES.FUNCTIONALITY]}
                  onChange={(e) =>
                    handleConsentChange(
                      CONSENT_TYPES.FUNCTIONALITY,
                      e.target.checked
                    )
                  }
                />
                <strong>Functionality Cookies</strong>
                <span>Enable enhanced functionality and personalization</span>
              </label>
            </div>

            <div className="consent-category">
              <label>
                <input
                  type="checkbox"
                  checked={selectedConsents[CONSENT_TYPES.PERSONALIZATION]}
                  onChange={(e) =>
                    handleConsentChange(
                      CONSENT_TYPES.PERSONALIZATION,
                      e.target.checked
                    )
                  }
                />
                <strong>Personalization Cookies</strong>
                <span>Remember your preferences and settings</span>
              </label>
            </div>
          </div>
        )}

        <div className="consent-buttons">
          <button className="btn-reject" onClick={handleRejectAll}>
            Reject All
          </button>

          <button
            className="btn-settings"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? "Hide Details" : "Customize"}
          </button>

          {showDetails && (
            <button className="btn-save" onClick={handleSavePreferences}>
              Save Preferences
            </button>
          )}

          <button className="btn-accept" onClick={handleAcceptAll}>
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsentBanner;
