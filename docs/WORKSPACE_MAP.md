# Workspace Map - New Landing

## Purpose

`new-landing` is the public-facing marketing and waitlist capture workspace for ArcenPay.

## High-Level Flow

1. User visits landing page (`/`)
2. User navigates to waitlist page (`/waitlist`)
3. User submits email via frontend form
4. Frontend posts to `POST /api/waitlist`
5. API route writes to Airtable
6. API route sends confirmation email via Resend

## Code Areas

- `app/page.tsx`
  - Main landing page orchestration
- `components/landing/*`
  - Visual sections (hero, features, infrastructure, pricing, CTA, etc.)
- `app/waitlist/page.tsx`
  - Waitlist UI flow
- `app/api/waitlist/route.ts`
  - Server-side validation + Airtable write + Resend send
- `docs/*`
  - Context and operating docs for this workspace

## External Dependencies

- Airtable API (store waitlist leads)
- Resend API (send confirmation email)

## Cross-Workspace Dependency

This workspace depends on product truth from `Arcenpay` repo for:
- Feature claims
- Architecture claims
- Launch-readiness messaging

Use `docs/LANDING_CONTEXT_PACK.md` as the approved messaging source for this workspace.
