import { useTranslations } from 'next-intl'
import CarCard from './CarCard'
import type { Car, CarPhoto } from '@/lib/supabase/types'

interface CarGridProps {
  cars: (Car & { car_photos: CarPhoto[] })[]
}

export default function CarGrid({ cars }: CarGridProps) {
  const t = useTranslations('cars')

  if (cars.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-secondary text-lg">{t('noResults')}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  )
}
