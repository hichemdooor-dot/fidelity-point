# Fidelity Point PWA — Phase 1

A responsive, installable Progressive Web App for the Fidelity Point loyalty network.

## Included
- Customer sign-up/sign-in using Supabase Auth
- Customer loyalty wallet with per-store balances
- Customer QR card issuance and rotation
- Partner store directory
- Customer transaction history and notifications
- Merchant portal with camera QR scanner
- Purchase points and reward redemption through trusted Edge Functions
- Platform-admin entry point
- French, Arabic and English interface
- Mobile-first responsive UI and offline shell caching

## 1. Configure Supabase
Open `config.js` and replace:

`PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE`

with the project's **publishable key** from Supabase → Project Settings → API Keys.

Project URL is already set to:
`https://nkkdodakqvaqmecprtei.supabase.co`

Never put a `service_role` or `sb_secret_...` key in browser code.

## 2. Deploy
The files in this repository are arranged for a static site deployment. Camera scanning requires HTTPS or localhost.

## 3. Important backend requirements
The Supabase project must contain the Fidelity Point schema and the two deployed functions:
- `fp-customer-card`
- `fp-pos`

The browser invokes these functions using the signed-in user's Supabase session.

## 4. Current implementation scope
The customer experience and cashier transaction flow are wired to the current database/API. The merchant and platform-admin management modules are starter interfaces; store onboarding, staff management, campaign editing, reward CRUD, and platform moderation need dedicated server-side authorization endpoints before enabling writes.

## 5. Test checklist
1. Create a test customer account.
2. Confirm the profile is created by the Auth trigger.
3. Create the customer's QR card.
4. Create a test store, owner membership and active earn rule using a trusted admin workflow.
5. Sign in as a cashier and scan the customer QR.
6. Record a test purchase and confirm the customer's store balance increases.
7. Redeem a reward and confirm points are deducted exactly once.
8. Confirm a QR from a different customer cannot access the first customer's balance.
9. Test the interface in French, Arabic and English.
10. Test install and camera access on Android Chrome.

## Notes
This is a first implementation package, not a claim that the full production platform is finished. Do not enable public store registration or admin writes until the required server-side role checks and moderation endpoints are deployed.
