'use client'

import { useTranslations } from 'next-intl'
import type { PricingBreakdown } from '@/lib/pricing'

interface PriceBreakdownProps {
  pricing: PricingBreakdown | null
}

export default function PriceBreakdown({ pricing }: PriceBreakdownProps) {
  const t = useTranslations('priceBreakdown')
  const tc = useTranslations('common')

  if (!pricing) {
    return (
      <div className="bg-gray-50 rounded-2xl p-6 text-center">
        <p className="text-gray-secondary text-sm">{t('selectDates')}</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-border p-6">
      <h3 className="font-semibold font-[family-name:var(--font-montserrat)] text-charcoal mb-4">
        {t('title')}
      </h3>

      <div className="space-y-3 text-sm">
        {/* Days */}
        <Row label={t('days')} value={`${pricing.days}`} />

        {/* Daily rate */}
        <Row
          label={t('dailyPrice')}
          value={
            pricing.discountPct > 0 ? (
              <span>
                <span className="line-through text-gray-secondary mr-1">
                  €{pricing.dailyRateEur.toFixed(2)}
                </span>
                €{pricing.discountedDailyRateEur.toFixed(2)}
              </span>
            ) : (
              `€${pricing.dailyRateEur.toFixed(2)}`
            )
          }
        />

        {/* Discount */}
        {pricing.discountPct > 0 && (
          <Row
            label={t('discount')}
            value={
              <span className="text-green-600 font-medium">-{pricing.discountPct}%</span>
            }
          />
        )}

        {/* Rental subtotal */}
        <Row label={t('rental')} value={`€${pricing.rentalSubtotalEur.toFixed(2)}`} />

        <hr className="border-gray-border" />

        {/* Extras */}
        {pricing.extrasBreakdown.map((extra) => (
          <Row
            key={extra.name}
            label={extra.name}
            value={`€${extra.totalEur.toFixed(2)}`}
          />
        ))}

        {/* Insurance */}
        {pricing.insuranceTotalEur > 0 && (
          <Row label={t('insurance')} value={`€${pricing.insuranceTotalEur.toFixed(2)}`} />
        )}

        {/* Fees */}
        {pricing.pickupFeeEur > 0 && (
          <Row label={t('pickupFee')} value={`€${pricing.pickupFeeEur.toFixed(2)}`} />
        )}
        {pricing.dropoffFeeEur > 0 && (
          <Row label={t('dropoffFee')} value={`€${pricing.dropoffFeeEur.toFixed(2)}`} />
        )}

        <Row label={t('serviceFee')} value={`€${pricing.serviceFeeEur.toFixed(2)}`} />

        {pricing.cardFeeEur > 0 && (
          <Row label={t('cardFee')} value={`€${pricing.cardFeeEur.toFixed(2)}`} />
        )}

        <hr className="border-gray-border" />

        {/* Total */}
        <div className="flex items-center justify-between pt-1">
          <span className="font-semibold text-charcoal">{t('totalPrice')}</span>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">€{pricing.totalEur.toFixed(2)}</p>
            <p className="text-xs text-gray-secondary">≈ ${pricing.totalUsd.toFixed(2)}</p>
          </div>
        </div>

        <p className="text-xs text-green-600 font-medium text-center mt-2">
          {tc('noDepositRequired')}
        </p>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-secondary">{label}</span>
      <span className="text-charcoal font-medium">{value}</span>
    </div>
  )
}
