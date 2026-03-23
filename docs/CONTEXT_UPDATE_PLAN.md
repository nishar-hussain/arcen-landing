# New Landing Context Update Plan

Date: 2026-03-22

This plan adapts the ArcenPay context plan to the `new-landing` workspace.

## Goals

1. Make onboarding fast for contributors touching the landing page.
2. Remove hidden runtime assumptions (especially waitlist env vars).
3. Keep landing claims aligned with real ArcenPay product state.
4. Create a stable context bridge between landing and product repos.

## Audit Snapshot (Current)

What existed before this update:
- No root `README.md`
- Single context dump file (`docs/arcen.md`)
- Minimal `.env.example`
- No API reference for waitlist endpoint
- No clear bridge doc for pulling verified product messaging

## Required Context Layers For This Workspace

1. Workspace onboarding context (`README.md`)
2. Structure and ownership context (`docs/WORKSPACE_MAP.md`)
3. Env/runtime contract (`docs/ENVIRONMENT_CONTRACT.md`)
4. API contract (`docs/API_REFERENCE_LANDING.md`)
5. Messaging bridge to product repo (`docs/LANDING_CONTEXT_PACK.md`)

## Execution Plan

## Phase 1 - Foundation (Done)

1. Add root `README.md`
2. Add workspace map document
3. Define where context lives

## Phase 2 - Runtime Contract (Done)

1. Define required env vars used by `app/api/waitlist/route.ts`
2. Update `.env.example` to include complete runtime variables
3. Clarify dev vs production expectations

## Phase 3 - API Context (Done)

1. Document `/api/waitlist` request/response contract
2. Document operational error modes and expected status codes

## Phase 4 - Product Alignment (Done)

1. Add landing context pack with approved positioning and proof points
2. Add guidance on what claims must be verified against main repo

## Ongoing Maintenance

1. On every product milestone, refresh `docs/LANDING_CONTEXT_PACK.md`
2. On every backend change to waitlist route, refresh `docs/API_REFERENCE_LANDING.md`
3. Keep `.env.example` in sync with actual `process.env` reads

## Definition of Done

1. New contributor can run landing locally in <= 10 minutes.
2. No undocumented environment variables in waitlist route.
3. Landing claims are traceable to current product documentation.
