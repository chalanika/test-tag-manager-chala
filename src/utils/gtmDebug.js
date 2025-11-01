// GTM Testing and Debug Utilities

// Check if GTM is properly loaded
export const checkGTMStatus = () => {
  const status = {
    gtmLoaded: !!window.google_tag_manager,
    dataLayerExists: !!window.dataLayer,
    gtagExists: !!window.gtag,
    dataLayerLength: window.dataLayer ? window.dataLayer.length : 0,
    containerId: window.google_tag_manager
      ? Object.keys(window.google_tag_manager)[0]
      : null,
  };

  console.log("🔍 GTM Status Check:", status);
  return status;
};

// View current dataLayer contents
export const viewDataLayer = () => {
  if (window.dataLayer) {
    console.log("📊 Current dataLayer contents:", window.dataLayer);
    return window.dataLayer;
  } else {
    console.log("❌ dataLayer not found");
    return [];
  }
};

// Test consent status
export const testConsentStatus = () => {
  const consentData = {
    localStorage: {
      granted: localStorage.getItem("consent_granted"),
      denied: localStorage.getItem("consent_denied"),
      timestamp: localStorage.getItem("consent_timestamp"),
    },
  };

  console.log("🍪 Consent Status:", consentData);
  return consentData;
};

// Simulate a test event
export const sendTestEvent = (eventName = "test_event", eventData = {}) => {
  if (window.dataLayer) {
    const testEvent = {
      event: eventName,
      test_timestamp: new Date().toISOString(),
      test_source: "debug_utility",
      ...eventData,
    };

    window.dataLayer.push(testEvent);
    console.log("🚀 Test event sent:", testEvent);
    return testEvent;
  } else {
    console.log("❌ Cannot send test event - dataLayer not found");
    return null;
  }
};

// Send a test page view with enhanced data
export const sendTestPageView = (pageName = "Test Page") => {
  if (window.dataLayer) {
    const testPageView = {
      event: "pageview",
      page_title: pageName,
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
      test_mode: true,
      timestamp: new Date().toISOString(),
    };

    window.dataLayer.push(testPageView);
    console.log("📊 Test page view sent:", testPageView);
    return testPageView;
  } else {
    console.log("❌ Cannot send test page view - dataLayer not found");
    return null;
  }
};

// Monitor dataLayer changes
export const monitorDataLayer = (duration = 10000) => {
  if (!window.dataLayer) {
    console.log("❌ Cannot monitor - dataLayer not found");
    return;
  }

  const initialLength = window.dataLayer.length;
  console.log(`🎯 Monitoring dataLayer for ${duration / 1000} seconds...`);
  console.log(`📊 Starting with ${initialLength} events`);

  const checkInterval = setInterval(() => {
    const currentLength = window.dataLayer.length;
    if (currentLength > initialLength) {
      const newEvents = window.dataLayer.slice(initialLength);
      console.log("🆕 New events detected:", newEvents);
    }
  }, 1000);

  setTimeout(() => {
    clearInterval(checkInterval);
    const finalLength = window.dataLayer.length;
    console.log(`✅ Monitoring complete. Final count: ${finalLength} events`);
    console.log(
      `📈 ${finalLength - initialLength} new events during monitoring`
    );
  }, duration);
};

// Get consent mode status from GTM
export const getGTMConsentStatus = () => {
  // This would require additional GTM configuration to expose consent status
  // For now, we'll check localStorage
  const granted = localStorage.getItem("consent_granted");
  const denied = localStorage.getItem("consent_denied");

  const status = {
    hasGrantedConsent: !!granted,
    hasConsentChoice: !!(granted || denied),
    grantedTypes: granted ? JSON.parse(granted) : [],
    deniedTypes: denied ? JSON.parse(denied) : [],
  };

  console.log("📋 GTM Consent Status:", status);
  return status;
};

// Complete GTM debug report
export const debugReport = () => {
  console.log("🔍 === GTM DEBUG REPORT ===");

  const gtmStatus = checkGTMStatus();
  const consentStatus = testConsentStatus();
  const gtmConsentStatus = getGTMConsentStatus();

  console.log("📊 Page URL:", window.location.href);
  console.log("📅 Report Time:", new Date().toISOString());

  const report = {
    url: window.location.href,
    timestamp: new Date().toISOString(),
    gtm: gtmStatus,
    consent: consentStatus,
    gtmConsent: gtmConsentStatus,
    dataLayerSnapshot: window.dataLayer ? window.dataLayer.slice(-5) : [],
  };

  console.log("📋 Complete Report:", report);
  return report;
};

// Helper to clear all consent and start fresh
export const resetConsentForTesting = () => {
  localStorage.removeItem("consent_granted");
  localStorage.removeItem("consent_denied");
  localStorage.removeItem("consent_timestamp");
  localStorage.removeItem("consent_version");

  console.log("🧹 Consent data cleared for testing");
  console.log("🔄 Refresh the page to see the consent banner again");
};
