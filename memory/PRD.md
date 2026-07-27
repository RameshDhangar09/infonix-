# HYT-SAFOP Kiosk — Product Requirements & Progress

## Original Problem
Redesign the HYT Engineering & SAFOP railway exhibition kiosk (V11) into a world-class, InnoTrans-quality interactive touchscreen experience. Move the Global Presence Map to the home screen as the primary attraction, add multi-language support (EN/DE/IT/PL), redesign Contact into a QR-driven "Let's Connect" experience, and reorganize About Us with company overview, manufacturing, R&D, timeline, certifications, and global reach. Delivered as **pure HTML/CSS/JS** (no framework, no build step) for kiosk deployment.

## Architecture
- **Pure static site** served from `/app/frontend/public/`
  - `index.html` — Single-page kiosk shell (Home / About / Solutions / Contact screens)
  - `styles.css` — Industrial Precision & Tactical Glow theme
  - `js/data.js` — 70 real railway project locations (Europe, Middle East, Asia, Africa, Americas, Oceania)
  - `js/i18n.js` — EN / DE / IT / PL translations (~150 keys × 4 languages)
  - `js/map.js` — Apache ECharts world map w/ glowing pins (effectScatter)
  - `js/app.js` — Router, attract mode, ripple, modal, QR generator
  - `data/world.json` — World GeoJSON (self-hosted 1 MB)
- **React shell disabled** (`src/index.js` is a no-op); CRA dev server serves `public/` as static host.
- **Third-party**: ECharts 5.5 (map), GSAP 3.12 (animations), Phosphor Icons (icons), api.qrserver.com (QR generation), Unsplash (imagery), Google Fonts (Barlow Condensed + Outfit + JetBrains Mono).

## Target Audience
- Exhibition visitors at InnoTrans, Middle East Rail, Transport Logistic
- Railway operators, government officials, engineers, procurement
- Touchscreen kiosk (1920×1080 landscape primary target)

## Implemented (Feb 27, 2026)
- **Home Screen**: Full-viewport ECharts world map with 70 glowing project pins (effectScatter + ripple), animated hero "Engineered in Italy. Delivered Worldwide.", live stats (62 countries / 500+ projects / 55 years / 24/7), floating attract bubbles (4 rotating prompts), pulsating "Touch the Map" prompt, region filter chips with animated zoom-to-region.
- **About Us**: Bento grid — Company Overview, Manufacturing Excellence (w/ image), R&D w/ checklist, Service Network, Engineering Capabilities (w/ image), Certifications (6 pills), Global Reach (4 stats). Milestones timeline (1968 → 2024).
- **Solutions**: 6 product cards — Traction Substations, Overhead Catenary, SCADA & Control, Testing & Commissioning, Lifetime Service, Onboard Power.
- **Contact ("Let's Connect")**: Headquarters info card (address, phone, email, website) + 5 large scannable QR cards (Website / Catalogue / vCard / Feedback / Mobile Enquire), animated CTA banner.
- **Multi-language**: Dropdown with flags (🇬🇧🇩🇪🇮🇹🇵🇱) in header; instant switch via `sessionStorage`. All UI + content translated for 4 languages.
- **Project modal**: Opens on pin click — flag, country/city, description, year/scope/voltage/client, category tags.
- **Motion & interaction**: Ripple effect on every click, floating particle canvas background, GSAP-ready timelines, glassmorphism (backdrop-blur 24 px), scroll-reveal on bento cards, pulsating dots, animated arrows.
- **Attract mode**: Auto-returns to home after 60 s idle.
- **Loader**: Boot-time animated loader with progress bar.

## Test Credentials
Not applicable — no authentication, backend, or user accounts.

## P0 Backlog (Deferred — nice-to-have polish)
- Replace placeholder external URLs in QR codes with the real HYT-SAFOP web endpoints once confirmed.
- Replace placeholder company address / phone / email if the client provides updated data (current values are reasonable Pordenone HQ defaults).
- Add ambient soundtrack toggle for exhibition mode.

## P1 Backlog
- Add project filtering by voltage / year / client type.
- Add case-study "deep dive" screens accessed from the project modal.
- Add print-friendly enquiry form (PDF export) for visitors without a phone.

## P2 Backlog
- Add Arabic + Simplified Chinese for Middle East / APAC shows.
- Add offline mode (bundle world.json and QR images into service worker).
