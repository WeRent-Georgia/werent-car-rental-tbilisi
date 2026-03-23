'use client'

import { useTranslations } from 'next-intl'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback } from 'react'
import type { CarCategory, FuelType, TransmissionType } from '@/lib/supabase/types'

const CATEGORIES: CarCategory[] = ['city', 'economy', 'suv', 'luxury', '4x4_offroad', 'hybrid']
const FUELS: FuelType[] = ['petrol', 'hybrid', 'diesel', 'electric']
const TRANSMISSIONS: TransmissionType[] = ['auto', 'manual']

export default function CarFilters() {
  const t = useTranslations('cars')
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      router.replace(`${pathname}?${params.toString()}`)
    },
    [router, pathname, searchParams]
  )

  const selectClass =
    'border border-gray-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-focus-blue transition-colors bg-white'

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <select
        className={selectClass}
        value={searchParams.get('category') || ''}
        onChange={(e) => updateFilter('category', e.target.value)}
      >
        <option value="">{t('allCategories')}</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat === '4x4_offroad' ? '4x4 / Offroad' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>

      <select
        className={selectClass}
        value={searchParams.get('transmission') || ''}
        onChange={(e) => updateFilter('transmission', e.target.value)}
      >
        <option value="">{t('allTransmissions')}</option>
        {TRANSMISSIONS.map((tr) => (
          <option key={tr} value={tr}>
            {tr === 'auto' ? 'Automatic' : 'Manual'}
          </option>
        ))}
      </select>

      <select
        className={selectClass}
        value={searchParams.get('fuel') || ''}
        onChange={(e) => updateFilter('fuel', e.target.value)}
      >
        <option value="">{t('allFuels')}</option>
        {FUELS.map((f) => (
          <option key={f} value={f}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </option>
        ))}
      </select>

      <select
        className={selectClass}
        value={searchParams.get('sort') || 'price_asc'}
        onChange={(e) => updateFilter('sort', e.target.value)}
      >
        <option value="price_asc">{t('sortLowToHigh')}</option>
        <option value="price_desc">{t('sortHighToLow')}</option>
      </select>
    </div>
  )
}
