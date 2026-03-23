import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { calculatePricing, calculateDays } from '@/lib/pricing'
import type { PaymentMethod } from '@/lib/supabase/types'

interface BookingRequest {
  carId: string
  pickupDate: string
  returnDate: string
  pickupLocationId: string
  dropoffLocationId: string
  selectedExtraIds: string[]
  insuranceTierId: string
  paymentMethod: PaymentMethod
  fullName: string
  email: string
  country: string
  phone: string
  additionalInfo: string | null
}

export async function POST(request: Request) {
  try {
    const body: BookingRequest = await request.json()

    // Validate required fields
    const required = ['carId', 'pickupDate', 'returnDate', 'pickupLocationId', 'dropoffLocationId', 'insuranceTierId', 'paymentMethod', 'fullName', 'email', 'country', 'phone'] as const
    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    // Validate dates
    const days = calculateDays(body.pickupDate, body.returnDate)
    if (days < 2) {
      return NextResponse.json({ error: 'Minimum rental is 2 days' }, { status: 400 })
    }

    // Validate payment method
    if (!['cash', 'card'].includes(body.paymentMethod)) {
      return NextResponse.json({ error: 'Invalid payment method' }, { status: 400 })
    }

    const supabase = await createClient()

    // Fetch all needed data in parallel
    const [
      { data: car },
      { data: seasonalRules },
      { data: discounts },
      { data: allExtras },
      { data: insuranceTier },
      { data: pickupLocation },
      { data: dropoffLocation },
      { data: settings },
    ] = await Promise.all([
      supabase.from('cars').select('*').eq('id', body.carId).eq('is_active', true).single(),
      supabase.from('seasonal_pricing').select('*').eq('car_id', body.carId),
      supabase.from('long_stay_discounts').select('*').eq('car_id', body.carId).order('min_days', { ascending: false }),
      supabase.from('extras').select('*').eq('is_active', true),
      supabase.from('insurance_tiers').select('*').eq('id', body.insuranceTierId).single(),
      supabase.from('locations').select('*').eq('id', body.pickupLocationId).single(),
      supabase.from('locations').select('*').eq('id', body.dropoffLocationId).single(),
      supabase.from('settings').select('*'),
    ])

    if (!car) {
      return NextResponse.json({ error: 'Car not found or inactive' }, { status: 404 })
    }
    if (!insuranceTier) {
      return NextResponse.json({ error: 'Insurance tier not found' }, { status: 404 })
    }
    if (!pickupLocation || !dropoffLocation) {
      return NextResponse.json({ error: 'Location not found' }, { status: 404 })
    }

    // Validate selected extras exist
    const selectedExtras = (allExtras ?? []).filter((e) => body.selectedExtraIds.includes(e.id))
    if (selectedExtras.length !== body.selectedExtraIds.length) {
      return NextResponse.json({ error: 'One or more extras not found' }, { status: 400 })
    }

    const settingsMap = Object.fromEntries((settings ?? []).map((s) => [s.key, parseFloat(s.value)]))
    const serviceFeeEur = settingsMap['service_fee_eur'] ?? 8
    const eurToUsdRate = settingsMap['eur_to_usd_rate'] ?? 1.08

    // Calculate pricing server-side (source of truth)
    const pricing = calculatePricing({
      basePriceEur: car.base_price_eur,
      days,
      pickupDate: body.pickupDate,
      returnDate: body.returnDate,
      seasonalRules: seasonalRules ?? [],
      longStayDiscounts: discounts ?? [],
      selectedExtras,
      insuranceTier,
      pickupLocation,
      dropoffLocation,
      paymentMethod: body.paymentMethod,
      serviceFeeEur,
      eurToUsdRate,
    })

    // Insert booking with snapshotted prices
    const { data: booking, error: insertError } = await supabase
      .from('bookings')
      .insert({
        car_id: body.carId,
        full_name: body.fullName,
        email: body.email,
        country: body.country,
        phone: body.phone,
        additional_info: body.additionalInfo,
        pickup_location_id: body.pickupLocationId,
        dropoff_location_id: body.dropoffLocationId,
        pickup_date: body.pickupDate,
        return_date: body.returnDate,
        days,
        insurance_tier_id: body.insuranceTierId,
        payment_method: body.paymentMethod,
        daily_rate_eur: pricing.dailyRateEur,
        discount_pct: pricing.discountPct,
        extras_total_eur: pricing.extrasTotalEur,
        insurance_total_eur: pricing.insuranceTotalEur,
        pickup_fee_eur: pricing.pickupFeeEur,
        dropoff_fee_eur: pricing.dropoffFeeEur,
        service_fee_eur: pricing.serviceFeeEur,
        card_fee_eur: pricing.cardFeeEur,
        total_eur: pricing.totalEur,
        total_usd: pricing.totalUsd,
        eur_to_usd_rate: eurToUsdRate,
        extras_snapshot: pricing.extrasBreakdown,
        car_snapshot: car,
        status: 'new',
      })
      .select('id')
      .single()

    if (insertError) {
      console.error('Booking insert error:', insertError)
      return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
    }

    // TODO: send confirmation email via Resend
    // TODO: send WhatsApp notification to WeRent team

    return NextResponse.json({ success: true, bookingId: booking.id }, { status: 201 })
  } catch (error) {
    console.error('Booking API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
