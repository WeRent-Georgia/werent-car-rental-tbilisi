'use client'

import { useTranslations } from 'next-intl'
import { Shield, ShieldCheck } from 'lucide-react'
import type { InsuranceTier } from '@/lib/supabase/types'

interface InsuranceSelectorProps {
  tiers: InsuranceTier[]
  selectedId: string
  onChange: (id: string) => void
}

export default function InsuranceSelector({ tiers, selectedId, onChange }: InsuranceSelectorProps) {
  const t = useTranslations('insurance')

  const premium = tiers.find((tier) => tier.is_default)
  const superCover = tiers.find((tier) => !tier.is_default)

  if (!premium || !superCover) return null

  return (
    <div>
      <h3 className="text-sm font-medium text-charcoal mb-3">{t('title')}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Premium */}
        <label
          className={`relative p-4 rounded-xl border cursor-pointer transition-colors ${
            selectedId === premium.id
              ? 'border-primary bg-primary/5'
              : 'border-gray-border hover:border-primary/50'
          }`}
        >
          <input
            type="radio"
            name="insurance"
            value={premium.id}
            checked={selectedId === premium.id}
            onChange={() => onChange(premium.id)}
            className="sr-only"
          />
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-semibold text-charcoal">{t('premiumName')}</span>
          </div>
          <p className="text-xs text-green-600 font-medium mb-2">{t('included')}</p>
          <ul className="text-xs text-gray-secondary space-y-1">
            <li>{t('deductible')}: ${premium.deductible_usd}</li>
            <li>{t('thirdParty')}: ${premium.third_party_liability_usd.toLocaleString()}</li>
            <li>{t('windshield')}: {t('notCovered')}</li>
            <li>{t('accessories')}: {t('notCovered')}</li>
          </ul>
        </label>

        {/* Super Cover */}
        <label
          className={`relative p-4 rounded-xl border cursor-pointer transition-colors ${
            selectedId === superCover.id
              ? 'border-primary bg-primary/5'
              : 'border-gray-border hover:border-primary/50'
          }`}
        >
          <input
            type="radio"
            name="insurance"
            value={superCover.id}
            checked={selectedId === superCover.id}
            onChange={() => onChange(superCover.id)}
            className="sr-only"
          />
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span className="font-semibold text-charcoal">{t('superCoverName')}</span>
          </div>
          <p className="text-xs text-primary font-medium mb-2">
            +€{superCover.price_per_day_eur}/{t('perDay')}
          </p>
          <ul className="text-xs text-gray-secondary space-y-1">
            <li>{t('deductible')}: $0</li>
            <li>{t('thirdParty')}: ${superCover.third_party_liability_usd.toLocaleString()}</li>
            <li>{t('windshield')}: {t('covered')}</li>
            <li>{t('accessories')}: {t('covered')}</li>
          </ul>
        </label>
      </div>
    </div>
  )
}
