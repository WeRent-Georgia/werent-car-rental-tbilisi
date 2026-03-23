'use client'

import { useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { calculatePricing, calculateDays } from '@/lib/pricing'
import DateRangePicker from './DateRangePicker'
import ExtrasSelector from './ExtrasSelector'
import InsuranceSelector from './InsuranceSelector'
import PersonalDetails from './PersonalDetails'
import PriceBreakdown from './PriceBreakdown'
import type { PersonalDetailsFormData } from './PersonalDetails'
import type {
  Car,
  Extra,
  InsuranceTier,
  Location,
  SeasonalPricing,
  LongStayDiscount,
  PaymentMethod,
} from '@/lib/supabase/types'

interface BookingFormProps {
  car: Car
  extras: Extra[]
  insuranceTiers: InsuranceTier[]
  locations: Location[]
  seasonalRules: SeasonalPricing[]
  longStayDiscounts: LongStayDiscount[]
  serviceFeeEur: number
  eurToUsdRate: number
}

export default function BookingForm({
  car,
  extras,
  insuranceTiers,
  locations,
  seasonalRules,
  longStayDiscounts,
  serviceFeeEur,
  eurToUsdRate,
}: BookingFormProps) {
  const t = useTranslations('booking')
  const router = useRouter()

  const defaultInsurance = insuranceTiers.find((tier) => tier.is_default) ?? insuranceTiers[0]

  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [pickupLocationId, setPickupLocationId] = useState(locations[0]?.id ?? '')
  const [dropoffLocationId, setDropoffLocationId] = useState(locations[0]?.id ?? '')
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([])
  const [selectedInsuranceId, setSelectedInsuranceId] = useState(defaultInsurance.id)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalDetailsFormData>()

  const pricing = useMemo(() => {
    if (!pickupDate || !returnDate) return null
    const days = calculateDays(pickupDate, returnDate)
    if (days < 2) return null

    const pickupLocation = locations.find((l) => l.id === pickupLocationId)
    const dropoffLocation = locations.find((l) => l.id === dropoffLocationId)
    const insuranceTier = insuranceTiers.find((tier) => tier.id === selectedInsuranceId)

    if (!pickupLocation || !dropoffLocation || !insuranceTier) return null

    return calculatePricing({
      basePriceEur: car.base_price_eur,
      days,
      pickupDate,
      returnDate,
      seasonalRules,
      longStayDiscounts,
      selectedExtras: extras.filter((e) => selectedExtraIds.includes(e.id)),
      insuranceTier,
      pickupLocation,
      dropoffLocation,
      paymentMethod,
      serviceFeeEur,
      eurToUsdRate,
    })
  }, [
    pickupDate,
    returnDate,
    pickupLocationId,
    dropoffLocationId,
    selectedExtraIds,
    selectedInsuranceId,
    paymentMethod,
    car.base_price_eur,
    seasonalRules,
    longStayDiscounts,
    extras,
    insuranceTiers,
    locations,
    serviceFeeEur,
    eurToUsdRate,
  ])

  const onSubmit = async (personalData: PersonalDetailsFormData) => {
    if (!pickupDate || !returnDate) return
    const days = calculateDays(pickupDate, returnDate)
    if (days < 2) return

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          carId: car.id,
          pickupDate,
          returnDate,
          pickupLocationId,
          dropoffLocationId,
          selectedExtraIds,
          insuranceTierId: selectedInsuranceId,
          paymentMethod,
          fullName: personalData.fullName,
          email: personalData.email,
          country: personalData.country,
          phone: personalData.phone,
          additionalInfo: personalData.additionalInfo || null,
        }),
      })

      const result = await res.json()

      if (!res.ok) {
        setSubmitError(result.error || t('submitError'))
        return
      }

      router.push(`/cars/${car.id}/confirmation?booking=${result.bookingId}`)
    } catch {
      setSubmitError(t('submitError'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectClass =
    'w-full border border-gray-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-focus-blue transition-colors'

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left column — booking config + personal details */}
        <div className="lg:col-span-3 space-y-8">
          {/* Dates */}
          <section>
            <h2 className="text-lg font-semibold font-[family-name:var(--font-montserrat)] text-charcoal mb-4">
              {t('rentalDetails')}
            </h2>
            <DateRangePicker
              pickupDate={pickupDate}
              returnDate={returnDate}
              onPickupChange={setPickupDate}
              onReturnChange={setReturnDate}
            />
          </section>

          {/* Locations */}
          <section>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                  {t('pickupLocation')}
                </label>
                <select
                  className={selectClass}
                  value={pickupLocationId}
                  onChange={(e) => setPickupLocationId(e.target.value)}
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                  {t('returnLocation')}
                </label>
                <select
                  className={selectClass}
                  value={dropoffLocationId}
                  onChange={(e) => setDropoffLocationId(e.target.value)}
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Payment method */}
          <section>
            <h3 className="text-sm font-medium text-charcoal mb-3">{t('paymentMethod')}</h3>
            <div className="grid grid-cols-2 gap-3">
              <label
                className={`p-3 rounded-xl border text-center cursor-pointer transition-colors text-sm ${
                  paymentMethod === 'cash'
                    ? 'border-primary bg-primary/5 font-semibold text-primary'
                    : 'border-gray-border hover:border-primary/50 text-charcoal'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={() => setPaymentMethod('cash')}
                  className="sr-only"
                />
                {t('payByCash')}
              </label>
              <label
                className={`p-3 rounded-xl border text-center cursor-pointer transition-colors text-sm ${
                  paymentMethod === 'card'
                    ? 'border-primary bg-primary/5 font-semibold text-primary'
                    : 'border-gray-border hover:border-primary/50 text-charcoal'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="sr-only"
                />
                {t('payByCard')}
              </label>
            </div>
            {paymentMethod === 'card' && (
              <p className="text-xs text-gray-secondary mt-2">{t('cardFeeNote')}</p>
            )}
          </section>

          {/* Extras */}
          <section>
            <ExtrasSelector
              extras={extras}
              selectedIds={selectedExtraIds}
              onChange={setSelectedExtraIds}
            />
          </section>

          {/* Insurance */}
          <section>
            <InsuranceSelector
              tiers={insuranceTiers}
              selectedId={selectedInsuranceId}
              onChange={setSelectedInsuranceId}
            />
          </section>

          {/* Personal details */}
          <section>
            <PersonalDetails register={register} errors={errors} />
          </section>

          {/* Submit error */}
          {submitError && (
            <p className="text-sm text-red-500 bg-red-50 rounded-xl p-3">{submitError}</p>
          )}

          {/* Mobile submit */}
          <div className="lg:hidden">
            <PriceBreakdown pricing={pricing} />
            <button
              type="submit"
              disabled={isSubmitting || !pricing}
              className="w-full mt-4 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white font-semibold py-3.5 px-6 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              {isSubmitting ? t('submitting') : t('completeBooking')}
            </button>
          </div>
        </div>

        {/* Right column — sticky price breakdown (desktop) */}
        <div className="hidden lg:block lg:col-span-2">
          <div className="sticky top-24 space-y-4">
            <PriceBreakdown pricing={pricing} />
            <button
              type="submit"
              disabled={isSubmitting || !pricing}
              className="w-full bg-primary hover:bg-primary-hover disabled:opacity-50 text-white font-semibold py-3.5 px-6 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              {isSubmitting ? t('submitting') : t('completeBooking')}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
