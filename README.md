# GMM Engineering — Official Web Architecture & AI4LL Orbital Space Explorer

**Live Production:** https://gmmengineering.com/  
**SUBÜ YAZEM × GMM Engineering — AI4LL Explorer:** https://gmmengineering.com/poweredby/yazem/  
**Current Build:** `1209 V22 Kepler`  
**Stewardship:** *AI-Operated · Human-in-the-Loop (FDE — M. Murat Güneş)*

## Architecture Highlights
- **Alphabet-Style 3-Tier Corporate Site** (`dist/`):
  - `/` — Overview & Parent Engineering Group
  - `/services/` — Core Engineering Capabilities & Enterprise References
  - `/demo/` — Interactive Modular Demos Hub (APE, MedSciDiscovery, RSNA Knee MRI AI, AI4LL, Voice AI)
  - `/contact/` — Corporate Registry, Tax Certificate (Drive-hosted), Commercial TRY/EUR IBANs & HQ
- **AI4LL Keplerian Orbital Space Explorer** (`dist/poweredby/yazem/`):
  - True Keplerian orbital mechanics ($\omega = \sqrt{\mu / a^3}$ + areal velocity $d\nu/dt \propto (a/r)^2$)
  - Multi-layered planetary atmospheres, 3–4 distinct elliptical moon orbital shells per planet (81 structured lessons `1.1–9.9`)
  - Tapered luminous rocket-exhaust wake trails behind traveling bodies + translucent future trajectory arcs
  - Interactive moon hover tooltips & sequential persistent moon labels on planet selection
  - WCAG AAA Live Classroom Companion (`assist.html`) synced over Cloudflare SSE (`/api/yazem-live`)
- **Zero-Stale-Cache & Online-First Offline Backup (`sw.js`, `assets/gmm-shell.js`)**:
  - Automatic first-load hosting version comparison (`/versions/versions.json`) with seamless cache refresh
  - Online-first operation with continuous background Offline Backup mode + 3-minute heartbeat ping
  - Pure-English canonical source with Cloudflare IP auto-translation & crisp inline SVG flag selector
- **2-Page Print-Ready A4 Orbital Brochure** (`brochure/`):
  - Page 1: High-impact deep-space architectural orbital cover poster
  - Page 2: Clean light detailed curriculum & dual-track (Kulvar A / Kulvar B) sheet

## Security & Quota Hygiene
- Strictly **zero credentials, secrets, or personal PII** committed.
- Lightweight text-first web bundle (~525 KB total) well within hosting quota; heavy media hosted on Google Drive.
