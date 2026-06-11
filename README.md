# hisFit

hisFit is an AI-style personal stylist MVP for men. It helps a user digitize a closet, describe a real-world scenario, and get a complete outfit recommendation from clothes they already own.

Live demo: https://objectstorage.us-ashburn-1.oraclecloud.com/n/idwvhrv19say/b/hisfit-demo-20260611-0917/o/index.html

Repository purpose: this repo contains the hackathon prototype submitted by Roulette Routers for the OCI Hackathon.

## Problem

Men often own enough clothes but still spend time deciding what combination fits a specific situation: date night, networking, travel, work, weather, or a dress code. The current workflow is manual: check the weather, scan the closet, try combinations, ask someone for feedback, and often overpack or buy something unnecessary.

Expected KPI: reduce outfit decision time from 10-15 minutes to under 60 seconds for common scenarios.

## Smallest Wedge

The first valuable wedge is not a full fashion marketplace. It is:

1. Upload or seed a small men's wardrobe.
2. Enter a scenario like "date night outside in Austin."
3. Get one complete fit with jacket, shirt, pants, shoes, and accessory.
4. Save it, request another option, share it, or build a travel capsule.

This gives immediate utility before deeper integrations such as calendar, live weather, avatar try-on, or shopping recommendations.

## MVP Features

- Digital closet with photo upload, item name, and optional shopping link.
- Scenario-aware outfit recommendation board.
- Vertical "current fit" collage for jacket, top, bottom, shoes, and accessory.
- "Nailed it", "Give me another option", and share-link flows.
- Packing capsule generator for trips.
- Closet inventory, usage, favorites, duplicate, and coverage signals.
- Public OCI Object Storage demo with no authentication wall.

## Technical Architecture

- Static frontend: `index.html`, `styles.css`, `app.js`.
- Client-side persistence: browser `localStorage`.
- Demo data: seeded men's wardrobe with generated product imagery.
- Recommendation engine: deterministic in-browser scoring that weighs occasion, venue, time, weather, temperature, formality, warmth, favorites, and wear history.
- Deployment: OCI Object Storage public object-read bucket.

## Prototype vs Production

Production-ready in this hackathon demo:

- Responsive browser UI.
- Public judge-safe demo URL with no login.
- Closet inventory flow.
- Outfit recommendation workflow.
- Packing capsule workflow.
- Share and feedback controls.
- OCI deployment.

Hackathon-grade / next production steps:

- Replace rule-based garment inference with OpenAI Vision garment tagging.
- Add Supabase or OCI-backed persistence for users, closets, looks, and shared links.
- Add real weather and calendar context.
- Add authenticated accounts.
- Persist shared outfits server-side instead of encoding them in the URL.
- Add purchase-gap and tailoring recommendations with explainability.

## Run

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

All data is stored in browser `localStorage`; there is no backend yet.
