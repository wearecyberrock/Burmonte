# BURMONTE Blueprint Academy

Interactive 3D scroll-driven trading education and mentorship website for **BURMONTE Blueprint Academy** (Kingston, Jamaica), built with React, TypeScript, Vite, Three.js WebGL, GSAP `ScrollTrigger`, and Lenis smooth scrolling.

## Live Funnel Links (`src/site/config.ts`)

- **Deriv Setup Link:** `https://track.deriv.com/_qbEpCPW1Ii_xidYl18iLj2Nd7ZgqdRLk/1/`
- **WhatsApp Concierge:** `https://wa.me/18768090451`

## Architecture Highlights

- **3D Generative Market Terrain (`src/site/components/MarketTerrain3D.tsx`)**: Full-bleed WebGL Three.js topological price-action landscape and 3D gold/emerald candlestick ribbon that morphs from erratic volatility into structured golden channels on scroll, paired with scroll-triggered HUD popups.
- **Centerpiece 3D Hero Smartphone & Persistent Dock (`src/site/components/PhoneConcierge.tsx`)**: Interactive metallic obsidian-and-gold 3D WhatsApp smartphone in the hero with mouse-tilt parallax, orbital rings, live quick-reply chat simulation, and scroll-choreographed bottom-right persistent docking alongside an `Open Deriv` quick-pill.
- **Interactive Risk & Discipline Simulator (`src/site/components/DisciplineSimulator.tsx`)**: Live interactive curve comparing structured Blueprint risk management vs. unstructured over-leveraging.
- **Scroll-Telling Chapters (`src/site/App.tsx`)**: Broker Foundation (Deriv Setup), Blueprint Methodology, Blueprint Academy Pathways (Starter, Pro USD 350, Elite JMD 90,000 / ~USD 560), and Final Conversion Stage.

## Local Development & Deployment

```powershell
npm install
npm run dev
npm run build
npm run preview
```

Cloudflare Worker deployment runs `npm run build` via `wrangler.jsonc` and serves `dist/` while keeping `robots.txt` open for `AdsBot-Google` and `AdsBot-Google-Mobile`.
