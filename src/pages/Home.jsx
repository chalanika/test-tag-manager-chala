import React, { useState } from "react";
import { trackInteraction } from "../utils/gtm";
import {
  debugReport,
  sendTestEvent,
  sendTestPageView,
  viewDataLayer,
  resetConsentForTesting,
  monitorDataLayer,
} from "../utils/gtmDebug";
import { getConsentStatus } from "../utils/consent";
import "./Home.css";

const Home = () => {
  const [showDebug, setShowDebug] = useState(false);

  const handleButtonClick = () => {
    trackInteraction("button", "Click Me", "click");
  };

  const handleDebugAction = (action) => {
    switch (action) {
      case "report":
        debugReport();
        break;
      case "dataLayer":
        viewDataLayer();
        break;
      case "testEvent":
        sendTestEvent("test_debug_event", { source: "debug_panel" });
        break;
      case "testPageView":
        sendTestPageView("Debug Test Page");
        break;
      case "consent":
        console.log("Current consent status:", getConsentStatus());
        break;
      case "monitor":
        monitorDataLayer(15000); // Monitor for 15 seconds
        break;
      case "reset":
        resetConsentForTesting();
        break;
      default:
        console.log("Unknown debug action:", action);
    }
  };

  return (
    <div className="page">
      <div className="page-content">
        <h1>Welcome to Our Website</h1>
        <p>
          This is the home page with Google Tag Manager and Consent Mode v2
          implementation.
        </p>

        <div className="demo-content">
          <button
            data-label="Submit Form"
            onClick={handleButtonClick}
            className="demo-button"
          >
            Click Me
          </button>
          <div className="box"></div>
          <div className="box2" data-color="#490505" data-width="500"></div>
          <div className="box3" data-color="green" data-var="loading"></div>
        </div>

        <div className="features">
          <h2>Features Implemented:</h2>
          <ul>
            <li>✅ Google Tag Manager with Consent Mode v2</li>
            <li>✅ Cookie consent banner with granular controls</li>
            <li>✅ Page view tracking (after consent)</li>
            <li>✅ User interaction tracking</li>
            <li>✅ Navigation tracking</li>
          </ul>
        </div>

        <div className="debug-section">
          <div className="debug-header">
            <h2>🔧 GTM Debug Panel</h2>
            <button
              className="debug-toggle"
              onClick={() => setShowDebug(!showDebug)}
            >
              {showDebug ? "Hide Debug Tools" : "Show Debug Tools"}
            </button>
          </div>

          {showDebug && (
            <div className="debug-panel">
              <p>
                Open your browser's Developer Console (F12) to see debug output:
              </p>

              <div className="debug-buttons">
                <button
                  onClick={() => handleDebugAction("report")}
                  className="debug-btn"
                >
                  📊 Full Debug Report
                </button>

                <button
                  onClick={() => handleDebugAction("dataLayer")}
                  className="debug-btn"
                >
                  📋 View dataLayer
                </button>

                <button
                  onClick={() => handleDebugAction("consent")}
                  className="debug-btn"
                >
                  🍪 Consent Status
                </button>

                <button
                  onClick={() => handleDebugAction("testEvent")}
                  className="debug-btn"
                >
                  🚀 Send Test Event
                </button>

                <button
                  onClick={() => handleDebugAction("testPageView")}
                  className="debug-btn"
                >
                  📊 Send Test Page View
                </button>

                <button
                  onClick={() => handleDebugAction("monitor")}
                  className="debug-btn"
                >
                  👀 Monitor Events (15s)
                </button>

                <button
                  onClick={() => handleDebugAction("reset")}
                  className="debug-btn debug-btn-danger"
                >
                  🧹 Reset Consent
                </button>
              </div>

              <div className="debug-info">
                <h4>Enhanced Page Tracking Features:</h4>
                <ul>
                  <li>
                    📊 <strong>Enhanced Page Views:</strong> Includes URL path,
                    search params, hash, and metadata
                  </li>
                  <li>
                    🎯 <strong>Session Tracking:</strong> Unique session IDs for
                    user journey analysis
                  </li>
                  <li>
                    📱 <strong>Device Info:</strong> Screen resolution, viewport
                    size, language
                  </li>
                  <li>
                    ⚡ <strong>Immediate Tracking:</strong> Page view sent
                    instantly when consent is granted
                  </li>
                  <li>
                    🛡️ <strong>Consent-Aware:</strong> Only tracks when
                    analytics consent is given
                  </li>
                </ul>

                <h4>How to Test:</h4>
                <ol>
                  <li>Open browser Developer Console (F12 → Console tab)</li>
                  <li>Click "Full Debug Report" to see current GTM status</li>
                  <li>
                    Navigate between pages and watch console for pageview events
                  </li>
                  <li>
                    Use "Send Test Page View" to see the enhanced data structure
                  </li>
                  <li>Use "Reset Consent" to test the consent banner again</li>
                  <li>
                    Grant different consent types and see how tracking changes
                  </li>
                </ol>

                <h4>Sample Page View Data Structure:</h4>
                <pre className="code-sample">
                  {`{
  event: 'pageview',
  page_title: 'Home',
  page: {
    url: '/path?param=value',
    path: '/path',
    search: '?param=value',
    hash: '#section',
    title: 'Page Title',
    referrer: 'https://example.com'
  },
  page_category: 'main',
  page_type: 'homepage',
  session_id: 'session_123456789',
  screen_resolution: '1920x1080',
  viewport_size: '1200x800',
  language: 'en-US'
}`}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
