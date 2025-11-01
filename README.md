# React GTM Consent Mode v2 Implementation

A complete implementation of Google Tag Manager with Consent Mode v2 for React applications, featuring granular cookie consent management and enhanced page tracking.

## 🚀 Features

- **Google Tag Manager Integration** with Consent Mode v2
- **Cookie Consent Banner** with granular controls
- **Enhanced Page View Tracking** with detailed metadata
- **User Interaction Tracking** for buttons, forms, and navigation
- **Consent Management Panel** for users to update preferences
- **Debug Tools** for testing and monitoring GTM events
- **GDPR/CCPA Compliant** consent handling

## 📊 Tracking Implementation

### Page View Events
```javascript
{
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
}
```

### Consent Events
- `consent_granted` - When user grants specific consent types
- `consent_denied` - When user denies specific consent types
- `consent_accept_all` - When user accepts all cookies
- `consent_reject_all` - When user rejects all cookies

## 🛠️ Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd new-css
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Update GTM Container ID**
   - Edit `index.html` and replace `GTM-W93NC74L` with your GTM container ID

4. **Run the development server**
   ```bash
   npm run dev
   ```

## 🎯 GTM Configuration

In your Google Tag Manager container, set up these triggers:

### 1. Page View Trigger
- **Trigger Type**: Custom Event
- **Event Name**: `pageview`
- **Fires On**: Some Custom Events
- **Condition**: `analytics_storage` equals `granted`

### 2. Consent Granted Trigger
- **Trigger Type**: Custom Event
- **Event Name**: `consent_granted`

### 3. User Interaction Trigger
- **Trigger Type**: Custom Event
- **Event Name**: `user_interaction`

## 🧪 Testing & Debug Tools

The application includes built-in debug tools accessible from the Home page:

- **📊 Full Debug Report** - Complete GTM status overview
- **📋 View dataLayer** - See all events in dataLayer
- **🍪 Consent Status** - Current consent preferences
- **🚀 Send Test Event** - Generate test events
- **📊 Send Test Page View** - Test enhanced page tracking
- **👀 Monitor Events** - Real-time event monitoring
- **🧹 Reset Consent** - Clear consent for testing

## 📁 Project Structure

```
src/
├── components/
│   ├── ConsentBanner.jsx      # Cookie consent banner
│   ├── ConsentManager.jsx     # Consent preferences modal
│   ├── Navigation.jsx         # Site navigation
│   └── Footer.jsx            # Footer with consent link
├── pages/
│   ├── Home.jsx              # Home page with debug tools
│   ├── About.jsx             # About page
│   └── Contact.jsx           # Contact page
├── hooks/
│   └── usePageTracking.js    # Page tracking hook
└── utils/
    ├── consent.js            # Consent management utilities
    ├── gtm.js               # GTM tracking utilities
    └── gtmDebug.js          # Debug and testing tools
```

## 🛡️ Privacy & Compliance

- **Default Denied**: All consent types start as denied
- **Granular Control**: Users can choose specific consent types
- **Persistent Storage**: Consent preferences saved locally
- **Consent-Aware Tracking**: Only tracks when consent is granted
- **Security Always Granted**: Essential security cookies always active

## 🌐 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🐛 Troubleshooting

### GTM Not Loading
- Check your GTM container ID in `index.html`
- Verify network connectivity
- Check browser console for errors

### Consent Not Working
- Clear browser storage and refresh
- Check console for consent-related logs
- Use the debug tools to monitor events

### Tracking Not Firing
- Ensure analytics consent is granted
- Check GTM triggers and tags configuration
- Use debug tools to monitor dataLayer events

---

Built with ❤️ using React, Vite, and Google Tag Manager Consent Mode v2
