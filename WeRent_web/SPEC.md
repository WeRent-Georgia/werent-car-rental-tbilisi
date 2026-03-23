# WeRent — Full Product Specification

## Overview
WeRent is a car rental platform based in Georgia, operating across multiple cities. The site allows customers to browse cars, calculate prices, and submit booking requests. No online payment — customers pay on pickup.

---

## 🚗 Fleet / Cars

Each car is defined by:

- **Brand + Model + Year range** (e.g. Toyota 4Runner, 2022)
- **Category**: City, Economy, SUV, Luxury, 4x4/Offroad, Hybrid
- **Drive type**: FWD, AWD, 4x4, 2WD
- **Fuel type**: Petrol, Hybrid, Diesel, Electric
- **Seats** (number)
- **Doors** (number)
- **Luggage capacity** (number of bags)
- **Transmission**: Auto / Manual
- **Feature tags** (stored as JSON array): Apple Carplay, Android Auto, Bluetooth Stereo, Parking Control, Collision Control, etc.
- **Usage tags** (stored as JSON array): City & Highway, Offroad, etc.
- **Multiple photos** (separate table, ordered by sort_order)
- **Status**: active / inactive

---

## 🎁 Extras (per day, selectable at booking)

Each extra has a name and a price per day. Current extras:

- Child Seat — €4/day
- Unlimited Wi-Fi — €4/day
- GPS — TBD price/day

Structure is extensible — any new extra follows the same pattern.

---

## 🛡️ Insurance Tiers (selectable at booking)

Two options presented at booking time:

### Premium (included, default)
- Price: €0/day (included)
- Deductible: $200 for damage or theft
- Third Party Liability: $50,000
- Windshield/mirrors: Not covered
- Accessories: Not covered
- Deposit: Not required

### Super Cover (upgrade)
- Price: €4/day
- Deductible: $0
- Third Party Liability: $100,000
- Windshield/mirrors: Covered
- Accessories: Covered
- Deposit: Not required

---

## 📍 Locations & Fees

Six pickup/return locations, each with configurable fees:

- Tbilisi
- Tbilisi Airport
- Batumi
- Batumi Airport
- Kutaisi
- Kutaisi Airport

Each location has:
- `pickup_fee` (numeric, EUR) — charged if customer picks up from this location
- `dropoff_fee` (numeric, EUR) — charged if customer drops off at this location

Pickup and return locations can be different (one-way rental allowed).

---

## 💰 Pricing Engine

### Base pricing
- Base price stored per car in **EUR**
- Manual USD/EUR exchange rate set by admin in settings table
- User can toggle display between EUR and USD

### Seasonal pricing
- Per car, per date range
- Either a `price_override` (hard EUR price per day) OR a `multiplier` (e.g. 1.3 = +30%) — not both
- Most specific/matching rule wins

### Long-stay discounts
- Configurable tiers in database (e.g. 7+ days → 10% off, 14+ days → 20% off)
- Highest applicable tier is applied
- Applied to base/seasonal daily rate before adding fees

### Constraints
- **Minimum rental: 2 days** — enforced in UI and API
- No promo codes (planned for phase 2)

### Service fee
- Fixed flat fee per booking (currently €8)
- Stored in settings table as `service_fee_eur`
- Always applied regardless of rental length

### Card fee
- If customer selects "Pay by Card": +3.5% applied to total
- Card payments are charged in GEL upon arrival (not online)

---

## 💳 Payment (on pickup — no online payment)

Two options selectable at booking:
- **Pay by Cash**
- **Pay by Card** (+3.5% fee, charged in GEL upon arrival)

Note displayed to customer: "In case of credit card payment, an additional 3.5% charge will be applied. Your card will be charged in GEL (Georgian Lari) upon arrival. Foreign banks usually have lower exchange rates for GEL than local exchange offices."

---

## 📋 Booking Request Form

Fields collected:
- Full Name
- Email*
- Country*
- Phone Number*
- Pickup location (dropdown)
- Return/dropoff location (dropdown)
- Pickup date
- Return date
- Extras selection (checkboxes with per-day price shown)
- Insurance tier selection (Premium included / Super Cover +€4/day)
- Payment method preference (Cash / Card)
- Additional booking information (free text — pickup/dropoff times, flight number if airport, special requests)

---

## 💵 Price Breakdown (shown live before submission)

Displayed in sidebar/summary panel, updates live as user makes selections:

| Line item | How calculated |
|---|---|
| Days | count of days in selected range |
| Daily price | base or seasonal price (strikethrough if discounted) |
| Discount | long-stay discount % if applicable |
| Extras | selected extras × price_per_day × days |
| Insurance upgrade | Super Cover price × days (if selected) |
| Pickup fee | from location config |
| Dropoff fee | from location config |
| Service fee | fixed (currently €8) |
| Card fee | +3.5% of subtotal (if card selected) |
| **Total** | sum of all above |

Currency toggles between EUR and USD using the admin-set exchange rate.

---

## 📤 Booking Notifications

On every new booking submission:
1. **Email confirmation** sent to customer (booking summary)
2. **WhatsApp notification** sent to WeRent team
3. Booking record saved in DB with status `new`

---

## 🌍 Languages

- **English (EN)** — primary
- **Russian (RU)**
- Georgian (GE) — out of scope

Implemented via `next-intl`.

---

## 🖥️ Admin Panel

Accessible only to authenticated admins (Supabase auth).

### Cars management
- Add / edit / deactivate cars
- Upload and reorder photos
- Set all car attributes

### Pricing management
- Add/edit/delete seasonal pricing rules per car
- Add/edit/delete long-stay discount tiers

### Location fees
- Set pickup_fee and dropoff_fee per location

### Extras management
- Add/edit/deactivate extras

### Insurance tiers
- Edit insurance tier details and pricing

### Settings
- Set USD/EUR exchange rate
- Set service fee amount

### Bookings
- View all bookings (list with filters)
- View booking detail
- Update booking status (new → confirmed → cancelled)

---

## ❌ Explicitly Out of Scope

- Real-time availability / calendar blocking
- Online payment / payment gateway
- Promo codes (phase 2)
- Georgian (GE) language
- Driver's license verification
- Age restrictions
- Deposit system
