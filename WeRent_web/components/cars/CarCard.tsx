import { useTranslations } from 'next-intl'
import { Users, Fuel, Cog, Briefcase } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { Car, CarPhoto } from '@/lib/supabase/types'

interface CarCardProps {
  car: Car & { car_photos: CarPhoto[] }
}

export default function CarCard({ car }: CarCardProps) {
  const t = useTranslations()
  const photo = car.car_photos?.sort((a, b) => a.sort_order - b.sort_order)[0]

  return (
    <Link
      href={`/cars/${car.id}`}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all p-4 block"
    >
      <div className="relative bg-gray-100 rounded-xl h-44 mb-4 overflow-hidden">
        {photo ? (
          <Image
            src={photo.url}
            alt={`${car.brand} ${car.model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <Cog className="w-12 h-12" />
          </div>
        )}
      </div>

      <h3 className="font-semibold text-charcoal mb-1">
        {car.brand} {car.model}
      </h3>

      <div className="flex items-center gap-3 text-sm text-gray-secondary mb-3">
        <span className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          {car.seats}
        </span>
        <span className="flex items-center gap-1">
          <Cog className="w-4 h-4" />
          {car.transmission === 'auto' ? 'Auto' : 'Manual'}
        </span>
        <span className="flex items-center gap-1">
          <Fuel className="w-4 h-4" />
          {car.fuel.charAt(0).toUpperCase() + car.fuel.slice(1)}
        </span>
        <span className="flex items-center gap-1">
          <Briefcase className="w-4 h-4" />
          {car.luggage}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-bold text-primary">€{car.base_price_eur}</span>
          <span className="text-sm text-gray-secondary">{t('common.perDay')}</span>
        </div>
        <span className="text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          {t('common.bookNow')} →
        </span>
      </div>
    </Link>
  )
}
