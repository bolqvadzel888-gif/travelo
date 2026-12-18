# Project memory

## Product intent & audience

- TRAVELO — car rental + travel booking platform (Cars • Transfers • Experiences), tagline "Your Journey Starts Here".
- Functional multi-page product: search, listings, booking requests, full admin/owner dashboards, customer accounts.
- Audience: travelers in Georgia (Tbilisi focus); multilingual — KA, EN, RU, AR (RTL), TR, DE. Customer-facing pages fully translated; dashboard screens not yet.
- Roles: admin (first account created via sign-in), owners (only via admin-created accounts — no public owner sign-up anywhere), customers (public registration available). Guests can book without an account.
- Marketplace/approval model: cars and bookings start "pending" and require admin approval; owners manage only their own cars (DB-enforced).
- Only admin's contact + WhatsApp details shown publicly (editable site-wide via admin dashboard "Site Contact" tab).

## Brand personality & voice

- Premium, elegant, professional; dark luxury aesthetic. Concise, travel-oriented copy.

## Visual design & UX direction

- Dark premium Tailwind theme; Lucide React icons (globe icon for language switcher); no extra UI packages.
- Homepage: Tbilisi hero + search bar (city, vehicle type, pickup/return dates), featured cars, booking request form.
- Car cards: photo, description, daily price. Responsive/mobile-friendly. RTL support for Arabic.
- Admin dashboard: tabbed UI — Bookings, Cars, Owner Accounts, Site Contact; one-tap approve/reject; multi-photo upload per car.
- Owner dashboard scoped to own cars, with visible note that edits go live after admin approval.
- Customer "My Bookings" page shows request status; pending bookings can be cancelled.
- Shared components: role-based page guards, reusable status badge, shared car-editing dialog for admin/owner.
- Framework: Vite + React, JSX, hooks, `@/` path alias.

## Decisions, constraints & rationale

- User explicitly wants their own existing Supabase project (named TRAVELO, existing admin account) — no new database, no data deletion. Path agreed: export code, set Project URL + anon key in `src/lib/supabase.ts`, run idempotent SQL setup script (adds only missing tables/policies).
- Uses the workspace's Supabase for auth + DB in the meantime (do not create a new DB without asking).
- DB schema: cars, bookings, staff profiles (admin/owner roles), customer accounts, site contact settings, photo storage bucket. RLS: approved cars only public, owners restricted to own cars, bookings routed to admin.
- New-user trigger reworked: public sign-up → customers; admin-created accounts → owners. Edge function exists for admin-only owner account creation (credentials stored securely — never in memory).
- Storage/helper function ordering fixed in migration (create function before dependent policies; `DROP POLICY IF EXISTS`).
- Fixed a permissions bug in the app's Supabase connection that broke car listings.
- No demo cars seeded: no admin account existed in the workspace project to own them; fleet populates when admin adds cars.
- Built incrementally; type check + build verified clean after each run.

## Open questions & assumptions

- Pending user decision: continue in Bolt-provisioned Supabase vs. self-host exported code pointed at their TRAVELO project.
- In progress (user requested; token limit hit mid-run): Transfers, Experiences, Contact pages; car detail page with photo gallery; dashboard translation switch-over.
- Translation strings for all six languages (dashboards, car detail, transfers/experiences/contact, sign-in) already added to i18n files but dashboards still render English — wiring them up is the immediate next step.
- Transfers page planned as fixed-price routes.
- Assumed single-admin model (first sign-up = admin); multi-admin behavior undefined.
- Owner-uploaded photos will replace demo image lookups over time.