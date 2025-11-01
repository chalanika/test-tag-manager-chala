import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "../utils/gtm";
import { hasConsent, CONSENT_TYPES } from "../utils/consent";

const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    // Track page view only if analytics consent is granted
    if (hasConsent(CONSENT_TYPES.ANALYTICS)) {
      const pageName = getPageName(location.pathname);
      const pageData = getPageData(location.pathname);

      // Enhanced page view tracking with additional metadata
      trackPageView(pageName, {
        page_category: pageData.category,
        page_type: pageData.type,
        user_agent: navigator.userAgent,
        screen_resolution: `${screen.width}x${screen.height}`,
        viewport_size: `${window.innerWidth}x${window.innerHeight}`,
        language: navigator.language,
        timestamp_local: new Date().toLocaleString(),
        session_id: getOrCreateSessionId(),
      });
    } else {
      console.log("📊 Page view not tracked - analytics consent not granted");
    }
  }, [location]);

  const getPageName = (pathname) => {
    switch (pathname) {
      case "/":
        return "Home";
      case "/about":
        return "About";
      case "/contact":
        return "Contact Us";
      default:
        return "Unknown Page";
    }
  };

  const getPageData = (pathname) => {
    switch (pathname) {
      case "/":
        return { category: "main", type: "homepage" };
      case "/about":
        return { category: "info", type: "about" };
      case "/contact":
        return { category: "engagement", type: "contact" };
      default:
        return { category: "other", type: "unknown" };
    }
  };

  const getOrCreateSessionId = () => {
    let sessionId = sessionStorage.getItem("session_id");
    if (!sessionId) {
      sessionId =
        "session_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
      sessionStorage.setItem("session_id", sessionId);
    }
    return sessionId;
  };
};

export default usePageTracking;
