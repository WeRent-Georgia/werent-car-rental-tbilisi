import type { SeasonalPricing, LongStayDiscount, Extra, InsuranceTier, Location, PaymentMethod } from './supabase/types'

// ── Types ──────────────────────────────────────────────

export interface PricingInput {
  basePriceEur: number
  days: number
  pickupDate: string
  returnDate: string
  seasonalRules: SeasonalPricing[]
  longStayDiscounts: LongStayDiscount[]
  selectedExtras: Extra[]
  insuranceTier: InsuranceTier
  pickupLocation: Location
  dropoffLocation: Location
  paymentMethod: PaymentMethod
  serviceFeeEur: number
  eurToUsdRate: number
}

export interface PricingBreakdown {
  days: number
  dailyRateEur: number
  discountPct: number
  discountedDailyRateEur: number
  rentalSubtotalEur: number
  extrasBreakdown: { name: string; pricePerDayEur: number; totalEur: number }[]
  extrasTotalEur: number
  insuranceTotalEur: number
  pickupFeeEur: number
  dropoffFeeEur: number
  serviceFeeEur: number
  cardFeeEur: number
  totalEur: number
  totalUsd: number
}

// ── Helpers ────────────────────────────────────────────

function round2(value: number): number {
  return Math.round(value * 100) / 100
}

export function calculateDays(pickupDate: string, returnDate: string): number {
  const pickup = new Date(pickupDate)
  const returnD = new Date(returnDate)
  const diffMs = returnD.getTime() - pickup.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

// ── Pricing Engine ─────────────────────────────────────

export function calculatePricing(input: PricingInput): PricingBreakdown {
  const {
    basePriceEur,
    days,
    pickupDate,
    returnDate,
    seasonalRules,
    longStayDiscounts,
    selectedExtras,
    insuranceTier,
    pickupLocation,
    dropoffLocation,
    paymentMethod,
    serviceFeeEur,
    eurToUsdRate,
  } = input

  // 1. Start with base price
  let dailyRateEur = basePriceEur

  // 2. Apply seasonal pricing (if any rule overlaps the booking dates)
  const overlapping = seasonalRules.filter(
    (rule) => rule.start_date <= returnDate && rule.end_date >= pickupDate
  )

  if (overlapping.length > 0) {
    // Pick the rule that produces the highest daily rate
    let highestRate = 0
    for (const rule of overlapping) {
      const rate = rule.price_override_eur != null
        ? rule.price_override_eur
        : basePriceEur * (rule.multiplier ?? 1)
      if (rate > highestRate) highestRate = rate
    }
    dailyRateEur = highestRate
  }

  // 3. Apply long-stay discount (highest applicable min_days tier)
  let discountPct = 0
  const sortedDiscounts = [...longStayDiscounts].sort((a, b) => b.min_days - a.min_days)
  for (const tier of sortedDiscounts) {
    if (days >= tier.min_days) {
      discountPct = tier.discount_pct
      break
    }
  }

  const discountedDailyRateEur = round2(dailyRateEur * (1 - discountPct / 100))

  // 4. Rental subtotal
  const rentalSubtotalEur = round2(discountedDailyRateEur * days)

  // 5. Extras
  const extrasBreakdown = selectedExtras.map((extra) => ({
    name: extra.name,
    pricePerDayEur: extra.price_per_day_eur,
    totalEur: round2(extra.price_per_day_eur * days),
  }))
  const extrasTotalEur = round2(extrasBreakdown.reduce((sum, e) => sum + e.totalEur, 0))

  // 6. Insurance
  const insuranceTotalEur = round2(insuranceTier.price_per_day_eur * days)

  // 7-8. Location fees
  const pickupFeeEur = pickupLocation.pickup_fee_eur
  const dropoffFeeEur = dropoffLocation.dropoff_fee_eur

  // 9. Service fee
  // (already passed in as serviceFeeEur)

  // 10. Card fee (3.5% of subtotal if card)
  const subtotalBeforeCardFee = round2(
    rentalSubtotalEur + extrasTotalEur + insuranceTotalEur + pickupFeeEur + dropoffFeeEur + serviceFeeEur
  )
  const cardFeeEur = paymentMethod === 'card' ? round2(subtotalBeforeCardFee * 0.035) : 0

  // 11. Total EUR
  const totalEur = round2(subtotalBeforeCardFee + cardFeeEur)

  // 12. Total USD
  const totalUsd = round2(totalEur * eurToUsdRate)

  return {
    days,
    dailyRateEur,
    discountPct,
    discountedDailyRateEur,
    rentalSubtotalEur,
    extrasBreakdown,
    extrasTotalEur,
    insuranceTotalEur,
    pickupFeeEur,
    dropoffFeeEur,
    serviceFeeEur,
    cardFeeEur,
    totalEur,
    totalUsd,
  }
}
