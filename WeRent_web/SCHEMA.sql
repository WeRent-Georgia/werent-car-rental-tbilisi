-- WeRent Database Schema
-- Run this in the Supabase SQL Editor to set up all tables, RLS policies, and seed data.

-- ============================================================
-- EXTENSIONS
-- ============================================================
create extension if not exists "uuid-ossp";

-- ============================================================
-- ENUMS
-- ============================================================
create type car_category as enum (
  'city', 'economy', 'suv', 'luxury', '4x4_offroad', 'hybrid'
);

create type drive_type as enum ('fwd', 'awd', '4x4', '2wd');

create type fuel_type as enum ('petrol', 'hybrid', 'diesel', 'electric');

create type transmission_type as enum ('auto', 'manual');

create type booking_status as enum ('new', 'confirmed', 'cancelled');

create type payment_method as enum ('cash', 'card');

-- ============================================================
-- TABLES
-- ============================================================

-- Cars
create table cars (
  id uuid primary key default uuid_generate_v4(),
  brand text not null,
  model text not null,
  year integer not null,
  category car_category not null,
  drive drive_type not null,
  fuel fuel_type not null,
  seats integer not null,
  doors integer not null,
  luggage integer not null default 0,
  transmission transmission_type not null,
  base_price_eur numeric(10,2) not null,
  feature_tags jsonb not null default '[]'::jsonb,
  usage_tags jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Car photos
create table car_photos (
  id uuid primary key default uuid_generate_v4(),
  car_id uuid not null references cars(id) on delete cascade,
  url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index idx_car_photos_car_id on car_photos(car_id);

-- Extras
create table extras (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  price_per_day_eur numeric(10,2) not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Insurance tiers
create table insurance_tiers (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  price_per_day_eur numeric(10,2) not null default 0,
  deductible_usd numeric(10,2) not null default 0,
  third_party_liability_usd numeric(10,0) not null default 0,
  covers_windshield boolean not null default false,
  covers_accessories boolean not null default false,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Locations
create table locations (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  slug text not null unique,
  pickup_fee_eur numeric(10,2) not null default 0,
  dropoff_fee_eur numeric(10,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Seasonal pricing (per car, per date range)
create table seasonal_pricing (
  id uuid primary key default uuid_generate_v4(),
  car_id uuid not null references cars(id) on delete cascade,
  start_date date not null,
  end_date date not null,
  price_override_eur numeric(10,2),
  multiplier numeric(5,2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint chk_seasonal_one_method check (
    (price_override_eur is not null and multiplier is null) or
    (price_override_eur is null and multiplier is not null)
  ),
  constraint chk_date_range check (end_date >= start_date)
);

create index idx_seasonal_pricing_car_id on seasonal_pricing(car_id);

-- Long-stay discounts (per car)
create table long_stay_discounts (
  id uuid primary key default uuid_generate_v4(),
  car_id uuid not null references cars(id) on delete cascade,
  min_days integer not null,
  discount_pct numeric(5,2) not null,
  created_at timestamptz not null default now(),
  constraint chk_min_days check (min_days >= 2),
  constraint chk_discount_range check (discount_pct > 0 and discount_pct < 100)
);

create index idx_long_stay_discounts_car_id on long_stay_discounts(car_id);

-- Settings (key-value store)
create table settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

-- Bookings (with snapshotted prices)
create table bookings (
  id uuid primary key default uuid_generate_v4(),
  car_id uuid not null references cars(id),
  -- Customer info
  full_name text not null,
  email text not null,
  country text not null,
  phone text not null,
  additional_info text,
  -- Rental details
  pickup_location_id uuid not null references locations(id),
  dropoff_location_id uuid not null references locations(id),
  pickup_date date not null,
  return_date date not null,
  days integer not null,
  -- Insurance
  insurance_tier_id uuid not null references insurance_tiers(id),
  -- Payment
  payment_method payment_method not null,
  -- Snapshotted pricing (never recalculate)
  daily_rate_eur numeric(10,2) not null,
  discount_pct numeric(5,2) not null default 0,
  extras_total_eur numeric(10,2) not null default 0,
  insurance_total_eur numeric(10,2) not null default 0,
  pickup_fee_eur numeric(10,2) not null default 0,
  dropoff_fee_eur numeric(10,2) not null default 0,
  service_fee_eur numeric(10,2) not null default 0,
  card_fee_eur numeric(10,2) not null default 0,
  total_eur numeric(10,2) not null,
  total_usd numeric(10,2) not null,
  eur_to_usd_rate numeric(6,4) not null,
  -- Snapshot of selected extras
  extras_snapshot jsonb not null default '[]'::jsonb,
  -- Status
  status booking_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Snapshot of car details at booking time
  car_snapshot jsonb not null default '{}'::jsonb,
  constraint chk_min_rental check (days >= 2)
);

create index idx_bookings_car_id on bookings(car_id);
create index idx_bookings_status on bookings(status);
create index idx_bookings_created_at on bookings(created_at desc);

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_cars_updated_at
  before update on cars for each row execute function update_updated_at();

create trigger trg_extras_updated_at
  before update on extras for each row execute function update_updated_at();

create trigger trg_insurance_tiers_updated_at
  before update on insurance_tiers for each row execute function update_updated_at();

create trigger trg_locations_updated_at
  before update on locations for each row execute function update_updated_at();

create trigger trg_seasonal_pricing_updated_at
  before update on seasonal_pricing for each row execute function update_updated_at();

create trigger trg_settings_updated_at
  before update on settings for each row execute function update_updated_at();

create trigger trg_bookings_updated_at
  before update on bookings for each row execute function update_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Enable RLS on all tables
alter table cars enable row level security;
alter table car_photos enable row level security;
alter table extras enable row level security;
alter table insurance_tiers enable row level security;
alter table locations enable row level security;
alter table seasonal_pricing enable row level security;
alter table long_stay_discounts enable row level security;
alter table settings enable row level security;
alter table bookings enable row level security;

-- Public read policies (anonymous users can read active data)
create policy "Public can read active cars"
  on cars for select using (is_active = true);

create policy "Public can read car photos"
  on car_photos for select using (
    exists (select 1 from cars where cars.id = car_photos.car_id and cars.is_active = true)
  );

create policy "Public can read active extras"
  on extras for select using (is_active = true);

create policy "Public can read insurance tiers"
  on insurance_tiers for select using (true);

create policy "Public can read locations"
  on locations for select using (true);

create policy "Public can read seasonal pricing"
  on seasonal_pricing for select using (true);

create policy "Public can read long-stay discounts"
  on long_stay_discounts for select using (true);

create policy "Public can read settings"
  on settings for select using (true);

-- Public can insert bookings (booking submission)
create policy "Public can create bookings"
  on bookings for insert with check (true);

-- Admin full access (authenticated users)
-- Cars
create policy "Admin full access to cars"
  on cars for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Car photos
create policy "Admin full access to car photos"
  on car_photos for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Extras
create policy "Admin full access to extras"
  on extras for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Insurance tiers
create policy "Admin full access to insurance tiers"
  on insurance_tiers for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Locations
create policy "Admin full access to locations"
  on locations for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Seasonal pricing
create policy "Admin full access to seasonal pricing"
  on seasonal_pricing for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Long-stay discounts
create policy "Admin full access to long-stay discounts"
  on long_stay_discounts for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Settings
create policy "Admin full access to settings"
  on settings for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Bookings
create policy "Admin full access to bookings"
  on bookings for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ============================================================
-- SEED DATA
-- ============================================================

-- Settings
insert into settings (key, value) values
  ('eur_to_usd_rate', '1.08'),
  ('service_fee_eur', '8.00');

-- Insurance tiers
insert into insurance_tiers (name, price_per_day_eur, deductible_usd, third_party_liability_usd, covers_windshield, covers_accessories, is_default) values
  ('Premium', 0, 200, 50000, false, false, true),
  ('Super Cover', 4, 0, 100000, true, true, false);

-- Locations
insert into locations (name, slug, pickup_fee_eur, dropoff_fee_eur) values
  ('Tbilisi', 'tbilisi', 0, 0),
  ('Tbilisi Airport', 'tbilisi-airport', 0, 0),
  ('Batumi', 'batumi', 0, 0),
  ('Batumi Airport', 'batumi-airport', 0, 0),
  ('Kutaisi', 'kutaisi', 0, 0),
  ('Kutaisi Airport', 'kutaisi-airport', 0, 0);

-- Extras
insert into extras (name, price_per_day_eur) values
  ('Child Seat', 4.00),
  ('Unlimited Wi-Fi', 4.00),
  ('GPS', 3.00);
