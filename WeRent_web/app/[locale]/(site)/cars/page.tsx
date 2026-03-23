import { getTranslations } from 'next-intl/server'
import { createClient } from '@/lib/supabase/server'
import CarFilters from '@/components/cars/CarFilters'
import CarGrid from '@/components/cars/CarGrid'
import { Suspense } from 'react'

interface CarsPageProps {
  searchParams: Promise<{
    category?: string
    transmission?: string
    fuel?: string
    seats?: string
    sort?: string
  }>
}

export default async function CarsPage({ searchParams }: CarsPageProps) {
  const t = await getTranslations('cars')
  const params = await searchParams
  const supabase = await createClient()

  let query = supabase
    .from('cars')
    .select('*, car_photos(id, car_id, url, sort_order, created_at)')
    .eq('is_active', true)

  if (params.category) {
    query = query.eq('category', params.category)
  }
  if (params.transmission) {
    query = query.eq('transmission', params.transmission)
  }
  if (params.fuel) {
    query = query.eq('fuel', params.fuel)
  }
  if (params.seats) {
    query = query.gte('seats', parseInt(params.seats))
  }

  if (params.sort === 'price_desc') {
    query = query.order('base_price_eur', { ascending: false })
  } else {
    query = query.order('base_price_eur', { ascending: true })
  }

  const { data: cars } = await query

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl lg:text-4xl font-bold font-[family-name:var(--font-montserrat)] text-charcoal mb-8">
          {t('title')}
        </h1>

        <div className="mb-8">
          <Suspense>
            <CarFilters />
          </Suspense>
        </div>

        <CarGrid cars={cars ?? []} />
      </div>
    </section>
  )
}
