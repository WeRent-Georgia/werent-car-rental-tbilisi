'use client'

import { useTranslations } from 'next-intl'
import type { UseFormRegister, FieldErrors } from 'react-hook-form'

export interface PersonalDetailsFormData {
  fullName: string
  email: string
  country: string
  phone: string
  additionalInfo: string
}

interface PersonalDetailsProps {
  register: UseFormRegister<PersonalDetailsFormData>
  errors: FieldErrors<PersonalDetailsFormData>
}

export default function PersonalDetails({ register, errors }: PersonalDetailsProps) {
  const t = useTranslations('booking')

  const inputClass =
    'w-full border border-gray-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-focus-blue transition-colors'
  const errorClass = 'text-xs text-red-500 mt-1'

  return (
    <div>
      <h3 className="text-sm font-medium text-charcoal mb-3">{t('personalDetails')}</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-charcoal mb-1">{t('fullName')}</label>
          <input
            {...register('fullName', { required: t('required') })}
            className={inputClass}
            placeholder={t('fullNamePlaceholder')}
          />
          {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label className="block text-sm text-charcoal mb-1">{t('email')}</label>
          <input
            type="email"
            {...register('email', {
              required: t('required'),
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: t('invalidEmail') },
            })}
            className={inputClass}
            placeholder={t('emailPlaceholder')}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-charcoal mb-1">{t('country')}</label>
            <input
              {...register('country', { required: t('required') })}
              className={inputClass}
              placeholder={t('countryPlaceholder')}
            />
            {errors.country && <p className={errorClass}>{errors.country.message}</p>}
          </div>
          <div>
            <label className="block text-sm text-charcoal mb-1">{t('phone')}</label>
            <input
              type="tel"
              {...register('phone', { required: t('required') })}
              className={inputClass}
              placeholder={t('phonePlaceholder')}
            />
            {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm text-charcoal mb-1">{t('additionalInfo')}</label>
          <textarea
            {...register('additionalInfo')}
            rows={3}
            className={inputClass}
            placeholder={t('additionalInfoPlaceholder')}
          />
        </div>
      </div>
    </div>
  )
}
