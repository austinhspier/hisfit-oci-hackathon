# hisFit Submission Notes

## Demo URL

https://objectstorage.us-ashburn-1.oraclecloud.com/n/idwvhrv19say/b/hisfit-demo-20260611-0917/o/index.html

Use the exact URL above for judging. The app is public and does not require authentication.

## Repository URL

Add the GitHub URL after pushing this repo.

## Impact Metric

hisFit targets a concrete productivity outcome: reduce everyday outfit decision time from 10-15 minutes to under 60 seconds for common scenarios such as date night, business travel, networking, and office events.

## Smallest Wedge

The smallest wedge is a men's scenario-based outfit recommender using clothes the user already owns:

1. Upload or seed closet items.
2. Enter a real scenario.
3. Receive a complete outfit collage.
4. Save, request another option, share for feedback, or build a packing capsule.

This wedge is intentionally narrower than a full fashion marketplace, and it delivers value before shopping, avatar, calendar, and weather integrations.

## Prototype vs Production

Production-ready in the hackathon demo:

- Public OCI deployment with no auth wall.
- Responsive static web app.
- Digital closet inventory.
- Scenario-based outfit recommendation.
- Packing capsule generation.
- Social feedback/share controls.

Hackathon-grade:

- Garment tagging and recommendations are simulated with deterministic in-browser rules.
- Closet data persists in browser localStorage.
- Shared fits are encoded in URLs rather than persisted server-side.

Production roadmap:

- OpenAI Vision for garment type, color, and style extraction.
- Backend database for users, closets, saved looks, and share links.
- Weather/calendar integration for richer context.
- Shopping-gap and tailoring recommendations.
- Authenticated user accounts.
