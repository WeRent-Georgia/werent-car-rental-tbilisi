'use client'

import { useTranslations } from 'next-intl'

interface DateRangePickerProps {
  pickupDate: string
  returnDate: string
  onPickupChange: (date: string) => void
  onReturnChange: (date: string) => void
}

export default function DateRangePicker({
  pickupDate,
  returnDate,
  onPickupChange,
  onReturnChange,
}: DateRangePickerProps) {
  const t = useTranslations('booking')

  const today = new Date().toISOString().split('T')[0]

  // Minimum return date: pickup + 2 days
  const minReturnDate = pickupDate
    ? new Date(new Date(pickupDate).getTime() + 2 * 86400000).toISOString().split('T')[0]
    : today

  const inputClass =
    'w-full border border-gray-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-focus-blue transition-colors'

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1">
          {t('pickupDate')}
        </label>
        <input
          type="date"
          value={pickupDate}
          min={today}
          onChange={(e) => {
            onPickupChange(e.target.value)
            // Reset return date if it's now invalid
            if (returnDate && e.target.value >= returnDate) {
              onReturnChange('')
            }
          }}
          className={inputClass}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1">
          {t('returnDate')}
        </label>
        <input
          type="date"
          value={returnDate}
          min={minReturnDate}
          onChange={(e) => onReturnChange(e.target.value)}
          className={inputClass}
          required
          disabled={!pickupDate}
        />
      </div>
    </div>
  )
}
