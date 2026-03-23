# WeRent — Claude Code Project Instructions

Read this file at the start of every session. It contains the project context, conventions, and rules that must be followed throughout development.

---

## Project Overview

WeRent is a car rental platform for Georgia (werent.ge). Customers browse cars, get live price calculations, and submit booking requests. No online payment — customers pay on pickup in cash or card.

**Full product spec**: `SPEC.md` — read this before building any new feature.
**Database schema**: `SCHEMA.sql` — reference this for all DB interactions.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS |
| Database | Supabase (Postgres + Auth) |
| CMS | Sanity.io (blog + static content) |
| Hosting | Vercel |
| i18n | next-intl (EN + RU only) |
| Forms | React Hook Form |
| Email | Resend (or similar) |
| WhatsApp | WhatsApp Business API / Twilio |

---

## Project Structure

```
/app
  /(site)             — public-facing site
    /page.tsx         — homepage
    /[location]/      — location pages (tbilisi, batumi, etc.)
    /cars/[id]/       — car detail + booking page
  /admin              — admin panel (auth protected)
    /cars/
    /bookings/
    /pricing/
    /settings/
  /api
    /bookings/        — booking submission endpoint
    /pricing/         — price calculation endpoint

/components
  /ui/                — shared UI primitives
  /booking/           — booking form components
  /cars/              — car card, car list, filters
  /admin/             — admin panel components

/lib
  /supabase/          — supabase client (server + browser)
  /pricing.ts         — pricing calculation logic (single source of truth)
  /i18n/              — next-intl config and messages

/messages
  /en.json
  /ru.json
```

---

## Critical Business Rules

### Pricing
- All prices are stored and calculated in **EUR**
- USD is display-only, converted using `eur_to_usd_rate` from the settings table
- **Minimum rental is 2 days** — enforce in both UI validation and API
- Seasonal pricing: use `price_override` (hard price) OR `multiplier` — never both
- Long-stay discount: find the highest `min_days` tier that applies, use its `discount_pct`
- Service fee is fixed per booking — read from `settings` table key `service_fee_eur`
- Card payment adds 3.5% to the total (applied last, after service fee)

### Booking prices must be SNAPSHOTTED
When a booking is created, copy all current prices into the booking record directly.
**Never** recalculate a historical booking from current prices — if prices change, old bookings must still show what the customer was quoted.

### Price calculation order
1. Get base price for car
2. Apply seasonal pricing rule for the date range (if any)
3. Apply long-stay discount (if applicable)
4. Multiply by number of days
5. Add extras (per day × days)
6. Add insurance upgrade (per day × days, if Super Cover)
7. Add pickup fee
8. Add dropoff fee
9. Add service fee (flat)
10. If card: add 3.5% of subtotal (steps 4–9)
11. Result = `total_eur`
12. `total_usd` = `total_eur × eur_to_usd_rate`

The pricing logic lives in `/lib/pricing.ts` — this is the single source of truth. Both the frontend (live preview) and the API (booking submission) must use the same function.

---

## Supabase Conventions

- Use **server components** with the Supabase SSR client for all data fetching
- Use **Row Level Security** — never bypass it
- Admin routes are protected via Supabase Auth — check session in middleware
- Client-side Supabase client only for auth state / realtime (not data fetching)

```ts
// Server component data fetching pattern
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

const supabase = createServerComponentClient({ cookies })
const { data, error } = await supabase.from('cars').select('*').eq('is_active', true)
```

---

## Settings Table Keys

| Key | Description | Example value |
|---|---|---|
| `eur_to_usd_rate` | EUR to USD exchange rate, set manually by admin | `"1.08"` |
| `service_fee_eur` | Flat service fee per booking in EUR | `"8.00"` |

Always parse these as floats: `parseFloat(setting.value)`

---

## i18n Rules

- All user-facing strings go in `/messages/en.json` and `/messages/ru.json`
- Never hardcode English strings in components
- Use `useTranslations()` hook in client components
- Use `getTranslations()` in server components
- Georgian language is out of scope — do not add it

---

## Booking Flow

1. User selects car on listing page
2. User is taken to car detail/booking page
3. Dates, locations, extras, insurance, payment method selected
4. Live price breakdown shown in sidebar (recalculates on every change)
5. User fills personal details form
6. User submits — POST to `/api/bookings`
7. API validates, calculates final price, saves to DB
8. API sends confirmation email to customer
9. API sends WhatsApp notification to WeRent team
10. User sees confirmation page

---

## Admin Panel

Protected by Supabase Auth. Admin users are identified by role in Supabase.

Admin can:
- CRUD cars and photos
- Set seasonal pricing per car
- Set long-stay discount tiers
- Set location fees (pickup/dropoff per location)
- Manage extras
- Edit insurance tier pricing
- Update settings (exchange rate, service fee)
- View and manage bookings (filter by status, view detail, change status)

---

## Out of Scope (do not build)

- Real-time availability / calendar blocking
- Online payment / payment gateway integration
- Promo codes (phase 2 — do not implement yet)
- Georgian (GE) language
- Driver's license verification
- Age restrictions
- Deposit system
