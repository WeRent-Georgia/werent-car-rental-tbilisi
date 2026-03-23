// Database types for Supabase
// These mirror the SCHEMA.sql definitions.
// For full type safety, generate types with: npx supabase gen types typescript --project-id <id> > lib/supabase/types.ts

export type CarCategory = 'city' | 'economy' | 'suv' | 'luxury' | '4x4_offroad' | 'hybrid'
export type DriveType = 'fwd' | 'awd' | '4x4' | '2wd'
export type FuelType = 'petrol' | 'hybrid' | 'diesel' | 'electric'
export type TransmissionType = 'auto' | 'manual'
export type BookingStatus = 'new' | 'confirmed' | 'cancelled'
export type PaymentMethod = 'cash' | 'card'

export interface Car {
  id: string
  brand: string
  model: string
  year: number
  category: CarCategory
  drive: DriveType
  fuel: FuelType
  seats: number
  doors: number
  luggage: number
  transmission: TransmissionType
  base_price_eur: number
  feature_tags: string[]
  usage_tags: string[]
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface CarPhoto {
  id: string
  car_id: string
  url: string
  sort_order: number
  created_at: string
}

export interface Extra {
  id: string
  name: string
  price_per_day_eur: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface InsuranceTier {
  id: string
  name: string
  price_per_day_eur: number
  deductible_usd: number
  third_party_liability_usd: number
  covers_windshield: boolean
  covers_accessories: boolean
  is_default: boolean
  created_at: string
  updated_at: string
}

export interface Location {
  id: string
  name: string
  slug: string
  pickup_fee_eur: number
  dropoff_fee_eur: number
  created_at: string
  updated_at: string
}

export interface SeasonalPricing {
  id: string
  car_id: string
  start_date: string
  end_date: string
  price_override_eur: number | null
  multiplier: number | null
  created_at: string
  updated_at: string
}

export interface LongStayDiscount {
  id: string
  car_id: string
  min_days: number
  discount_pct: number
  created_at: string
}

export interface Setting {
  key: string
  value: string
  updated_at: string
}

export interface Booking {
  id: string
  car_id: string
  full_name: string
  email: string
  country: string
  phone: string
  additional_info: string | null
  pickup_location_id: string
  dropoff_location_id: string
  pickup_date: string
  return_date: string
  days: number
  insurance_tier_id: string
  payment_method: PaymentMethod
  daily_rate_eur: number
  discount_pct: number
  extras_total_eur: number
  insurance_total_eur: number
  pickup_fee_eur: number
  dropoff_fee_eur: number
  service_fee_eur: number
  card_fee_eur: number
  total_eur: number
  total_usd: number
  eur_to_usd_rate: number
  extras_snapshot: ExtraSnapshot[]
  status: BookingStatus
  created_at: string
  updated_at: string
  car_snapshot: Record<string, unknown>
}

export interface ExtraSnapshot {
  name: string
  price_per_day_eur: number
  total_eur: number
}

// NOTE: For full Supabase type safety, generate types with:
// npx supabase gen types typescript --project-id <id> > lib/supabase/database.types.ts
// Then pass the generated Database type to createClient<Database>()
