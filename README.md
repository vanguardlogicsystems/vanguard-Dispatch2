# Vanguard Dispatch

A logistics communication and dispatch intelligence system.

**Separate product from Vanguard OS — do not merge.**

## Setup

```bash
npm install
npm run dev     # → http://localhost:3001
npm run build
```

## Deploy (Vercel)

```bash
vercel
```

## Structure

```
src/
├── App.jsx                      # Root — landing ↔ dashboard routing
├── main.jsx                     # React entry
├── data.js                      # Drivers, messages, logic, mock data
└── components/
    ├── LandingPage.jsx          # Full marketing landing page
    ├── Dashboard.jsx            # Application — split layout
    ├── MetricsBar.jsx           # Live metrics top bar
    ├── DriverList.jsx           # Driver list with status
    ├── MessageFeed.jsx          # Communication feed
    ├── CommandPanel.jsx         # Right-side command + activity log
    └── Footer.jsx               # "Vanguard Logic Systems" footer
```

## Fonts
- DM Sans (body, UI)
- DM Mono (driver IDs, commands, code)
Loaded from Google Fonts.

---

Vanguard Logic Systems
