'use client'

import { useTranslations } from 'next-intl'
import type { Extra } from '@/lib/supabase/types'

interface ExtrasSelectorProps {
  extras: Extra[]
  selectedIds: string[]
  onChange: (ids: string[]) => void
}

export default function ExtrasSelector({ extras, selectedIds, onChange }: ExtrasSelectorProps) {
  const t = useTranslations('booking')

  const toggle = (id: string) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((x) => x !== id))
    } else {
      onChange([...selectedIds, id])
    }
  }

  return (
    <div>
      <h3 className="text-sm font-medium text-charcoal mb-3">{t('extras')}</h3>
      <div className="space-y-2">
        {extras.map((extra) => (
          <label
            key={extra.id}
            className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${
              selectedIds.includes(extra.id)
                ? 'border-primary bg-primary/5'
                : 'border-gray-border hover:border-primary/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedIds.includes(extra.id)}
                onChange={() => toggle(extra.id)}
                className="w-4 h-4 accent-primary"
              />
              <span className="text-sm text-charcoal">{extra.name}</span>
            </div>
            <span className="text-sm font-medium text-primary">
              €{extra.price_per_day_eur}/{t('perDay')}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
