// Google Tag Manager tracking utilities

// Enhanced page view tracking with detailed URL information
export const trackPageView = (pageName, additionalData = {}) => {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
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
      timestamp: new Date().toISOString(),
      ...additionalData,
    });

    console.log(`📊 Page view tracked: ${pageName} - ${location.pathname}`);
  }
};

// Alternative simplified page view (for backwards compatibility)
export const trackSimplePageView = (
  pageName,
  pageUrl = window.location.href
) => {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
      event: "page_view",
      page_title: pageName,
      page_location: pageUrl,
      page_path: window.location.pathname,
    });
  }
};

// Track virtual page views (for SPAs)
export const trackVirtualPageView = (
  virtualPath,
  pageName,
  additionalData = {}
) => {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
      event: "pageview",
      page_title: pageName,
      page: {
        url: virtualPath,
        path: virtualPath,
        virtual: true,
        title: document.title,
        referrer: document.referrer,
      },
      page_location: window.location.origin + virtualPath,
      page_path: virtualPath,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });

    console.log(`📊 Virtual page view tracked: ${pageName} - ${virtualPath}`);
  }
};

// Track custom events
export const trackEvent = (eventName, eventParameters = {}) => {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...eventParameters,
    });
  }
};

// Track user interactions
export const trackInteraction = (
  elementType,
  elementText,
  action = "click"
) => {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
      event: "user_interaction",
      interaction_type: action,
      element_type: elementType,
      element_text: elementText,
      timestamp: new Date().toISOString(),
    });
  }
};

// Track navigation events
export const trackNavigation = (fromPage, toPage) => {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({
      event: "navigation",
      from_page: fromPage,
      to_page: toPage,
      navigation_time: new Date().toISOString(),
    });
  }
};
