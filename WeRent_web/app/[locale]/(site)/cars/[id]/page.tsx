import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import PhotoGallery from '@/components/cars/PhotoGallery'
import CarSpecs from '@/components/cars/CarSpecs'
import BookingForm from '@/components/booking/BookingForm'

interface CarDetailPageProps {
  params: Promise<{ id: string; locale: string }>
}

export default async function CarDetailPage({ params }: CarDetailPageProps) {
  const { id } = await params
  const t = await getTranslations()
  const supabase = await createClient()

  const [
    { data: car },
    { data: photos },
    { data: seasonalRules },
    { data: discounts },
    { data: extras },
    { data: insuranceTiers },
    { data: locations },
    { data: settings },
  ] = await Promise.all([
    supabase.from('cars').select('*').eq('id', id).eq('is_active', true).single(),
    supabase.from('car_photos').select('*').eq('car_id', id).order('sort_order'),
    supabase.from('seasonal_pricing').select('*').eq('car_id', id),
    supabase.from('long_stay_discounts').select('*').eq('car_id', id).order('min_days', { ascending: false }),
    supabase.from('extras').select('*').eq('is_active', true),
    supabase.from('insurance_tiers').select('*'),
    supabase.from('locations').select('*'),
    supabase.from('settings').select('*'),
  ])

  if (!car) notFound()

  const settingsMap = Object.fromEntries((settings ?? []).map((s) => [s.key, parseFloat(s.value)]))
  const serviceFeeEur = settingsMap['service_fee_eur'] ?? 8
  const eurToUsdRate = settingsMap['eur_to_usd_rate'] ?? 1.08

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl lg:text-4xl font-bold font-[family-name:var(--font-montserrat)] text-charcoal">
            {car.brand} {car.model}
          </h1>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold text-primary">€{car.base_price_eur}</span>
            <span className="text-gray-secondary">{t('common.perDay')}</span>
          </div>
        </div>

        {/* Photo gallery */}
        <div className="mb-8">
          <PhotoGallery photos={photos ?? []} alt={`${car.brand} ${car.model}`} />
        </div>

        {/* Car specs */}
        <div className="mb-10">
          <CarSpecs car={car} />
        </div>

        {/* Booking form + price breakdown */}
        <BookingForm
          car={car}
          extras={extras ?? []}
          insuranceTiers={insuranceTiers ?? []}
          locations={locations ?? []}
          seasonalRules={seasonalRules ?? []}
          longStayDiscounts={discounts ?? []}
          serviceFeeEur={serviceFeeEur}
          eurToUsdRate={eurToUsdRate}
        />
      </div>
    </section>
  )
}
