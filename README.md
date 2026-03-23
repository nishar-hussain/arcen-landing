# ArcenPay New Landing

Marketing and waitlist landing workspace for ArcenPay.

This repo is focused on:
- Product storytelling and conversion UX
- Waitlist capture (`/waitlist`)
- Waitlist backend integration (Airtable + Resend)

## Quick Start

Requirements:
- Node.js 20+
- npm 10+

Install and run:

```bash
npm install
npm run dev
```

Open:
- Landing page: `http://localhost:3000`
- Waitlist page: `http://localhost:3000/waitlist`

## Scripts

- `npm run dev` -> start local dev server
- `npm run build` -> production build
- `npm run start` -> run production build
- `npm run lint` -> lint project

## Project Structure

- `app/page.tsx` -> home page composition
- `components/landing/*` -> landing page sections
- `app/waitlist/page.tsx` -> waitlist UI
- `app/api/waitlist/route.ts` -> waitlist submission API (Airtable + Resend)
- `docs/*` -> context and execution docs

## Context Docs

- `docs/CONTEXT_UPDATE_PLAN.md`
- `docs/WORKSPACE_MAP.md`
- `docs/ENVIRONMENT_CONTRACT.md`
- `docs/API_REFERENCE_LANDING.md`
- `docs/LANDING_CONTEXT_PACK.md`

## Related Workspace

Main product workspace lives in `Arcenpay` monorepo.
Use `docs/LANDING_CONTEXT_PACK.md` here to keep marketing copy aligned with product capabilities.
