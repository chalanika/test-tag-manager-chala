// Google Consent Mode v2 utilities

export const CONSENT_TYPES = {
  ANALYTICS: "analytics_storage",
  ADVERTISING: "ad_storage",
  AD_USER_DATA: "ad_user_data",
  AD_PERSONALIZATION: "ad_personalization",
  FUNCTIONALITY: "functionality_storage",
  PERSONALIZATION: "personalization_storage",
  SECURITY: "security_storage",
};

// Initialize gtag function if not already available
const initializeGtag = () => {
  if (typeof window !== "undefined" && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
};

// Load gtag.js script dynamically (for enhanced tracking)
export const loadGtagScript = (googleTagId) => {
  if (typeof window !== "undefined" && googleTagId) {
    const existingScript = document.querySelector(
      `script[src*="gtag/js?id=${googleTagId}"]`
    );
    if (!existingScript) {
      const gtagScript = document.createElement("script");
      gtagScript.async = true;
      gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${googleTagId}`;

      const firstScript = document.getElementsByTagName("script")[0];
      firstScript.parentNode.insertBefore(gtagScript, firstScript);
    }
  }
};

// Grant specific consent types with improved gtag integration
export const grantConsent = (consentTypes) => {
  if (typeof window !== "undefined") {
    initializeGtag();

    const consentUpdate = {};
    consentTypes.forEach((type) => {
      consentUpdate[type] = "granted";
    });

    // Use gtag for consent update (as per Google documentation)
    if (window.gtag) {
      window.gtag("consent", "update", consentUpdate);
    }

    // Store consent in localStorage with improved structure
    const consentData = {
      granted: consentTypes,
      timestamp: Date.now(),
      version: "v2",
    };
    localStorage.setItem(
      "consent_granted",
      JSON.stringify(consentData.granted)
    );
    localStorage.setItem("consent_timestamp", consentData.timestamp.toString());
    localStorage.setItem("consent_version", consentData.version);

    // Remove any previous denial records for granted types
    const previousDenied = getDeniedConsent();
    const stillDenied = previousDenied.filter(
      (type) => !consentTypes.includes(type)
    );
    if (stillDenied.length !== previousDenied.length) {
      localStorage.setItem("consent_denied", JSON.stringify(stillDenied));
    }

    // Trigger custom event for tracking
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "consent_granted",
      consent_types: consentTypes,
      consent_timestamp: consentData.timestamp,
    });

    // If analytics consent was just granted, trigger immediate page view
    if (consentTypes.includes(CONSENT_TYPES.ANALYTICS)) {
      // Small delay to ensure gtag is ready
      setTimeout(() => {
        window.dataLayer.push({
          event: "pageview",
          page_title: document.title,
          page: {
            url: location.pathname + location.search,
            path: location.pathname,
            search: location.search,
            hash: location.hash,
            title: document.title,
            referrer: document.referrer,
          },
          page_location: window.location.href,
          page_path: window.location.pathname,
          consent_trigger: "immediate_after_grant",
          timestamp: new Date().toISOString(),
        });
        console.log("📊 Immediate page view sent after consent granted");
      }, 100);
    }

    console.log("✅ Consent granted for:", consentTypes);
  }
};

// Deny specific consent types
export const denyConsent = (consentTypes) => {
  if (typeof window !== "undefined") {
    initializeGtag();

    const consentUpdate = {};
    consentTypes.forEach((type) => {
      consentUpdate[type] = "denied";
    });

    // Use gtag for consent update
    if (window.gtag) {
      window.gtag("consent", "update", consentUpdate);
    }

    // Store denial in localStorage
    const previousDenied = getDeniedConsent();
    const newDenied = [...new Set([...previousDenied, ...consentTypes])];
    localStorage.setItem("consent_denied", JSON.stringify(newDenied));
    localStorage.setItem("consent_timestamp", Date.now().toString());

    // Remove from granted list if previously granted
    const previousGranted = getGrantedConsent();
    const stillGranted = previousGranted.filter(
      (type) => !consentTypes.includes(type)
    );
    if (stillGranted.length !== previousGranted.length) {
      localStorage.setItem("consent_granted", JSON.stringify(stillGranted));
    }

    // Trigger custom event for tracking
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "consent_denied",
      consent_types: consentTypes,
      consent_timestamp: Date.now(),
    });

    console.log("❌ Consent denied for:", consentTypes);
  }
};

// Grant all non-essential consent types (Accept All functionality)
export const grantAllConsent = () => {
  const allConsentTypes = Object.values(CONSENT_TYPES).filter(
    (type) => type !== CONSENT_TYPES.SECURITY
  );
  grantConsent(allConsentTypes);

  // Additional dataLayer event for "Accept All"
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "consent_accept_all",
    consent_timestamp: Date.now(),
  });
};

// Deny all non-essential consent types (Reject All functionality)
export const denyAllConsent = () => {
  const allConsentTypes = Object.values(CONSENT_TYPES).filter(
    (type) => type !== CONSENT_TYPES.SECURITY
  );
  denyConsent(allConsentTypes);

  // Additional dataLayer event for "Reject All"
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "consent_reject_all",
    consent_timestamp: Date.now(),
  });
};

// Check if consent has been given
export const hasConsent = (consentType) => {
  if (typeof window !== "undefined") {
    const grantedConsent = localStorage.getItem("consent_granted");
    if (grantedConsent) {
      const consentTypes = JSON.parse(grantedConsent);
      return consentTypes.includes(consentType);
    }
  }
  return false;
};

// Get all granted consent types
export const getGrantedConsent = () => {
  if (typeof window !== "undefined") {
    const grantedConsent = localStorage.getItem("consent_granted");
    return grantedConsent ? JSON.parse(grantedConsent) : [];
  }
  return [];
};

// Get all denied consent types
export const getDeniedConsent = () => {
  if (typeof window !== "undefined") {
    const deniedConsent = localStorage.getItem("consent_denied");
    return deniedConsent ? JSON.parse(deniedConsent) : [];
  }
  return [];
};

// Clear all consent
export const clearConsent = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("consent_granted");
    localStorage.removeItem("consent_denied");
    localStorage.removeItem("consent_timestamp");
    localStorage.removeItem("consent_version");

    // Reset to default denied state
    initializeGtag();
    if (window.gtag) {
      const allConsentTypes = Object.values(CONSENT_TYPES).filter(
        (type) => type !== CONSENT_TYPES.SECURITY
      );

      const defaultDenied = {};
      allConsentTypes.forEach((type) => {
        defaultDenied[type] = "denied";
      });

      window.gtag("consent", "update", defaultDenied);
    }

    console.log("🧹 All consent cleared - reset to default denied state");
  }
};

// Check if consent banner should be shown
export const shouldShowConsentBanner = () => {
  if (typeof window !== "undefined") {
    const hasGranted = localStorage.getItem("consent_granted");
    const hasDenied = localStorage.getItem("consent_denied");
    return !hasGranted && !hasDenied;
  }
  return true;
};

// Get consent status summary
export const getConsentStatus = () => {
  const granted = getGrantedConsent();
  const denied = getDeniedConsent();
  const timestamp = localStorage.getItem("consent_timestamp");

  return {
    granted,
    denied,
    timestamp: timestamp ? parseInt(timestamp) : null,
    hasChoiceMade: granted.length > 0 || denied.length > 0,
    needsBanner: shouldShowConsentBanner(),
  };
};
