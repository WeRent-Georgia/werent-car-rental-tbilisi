import { useTranslations } from 'next-intl'
import {
  Calendar,
  Users,
  DoorOpen,
  Fuel,
  Cog,
  Briefcase,
  Gauge,
  Mountain,
} from 'lucide-react'
import type { Car } from '@/lib/supabase/types'

interface CarSpecsProps {
  car: Car
}

export default function CarSpecs({ car }: CarSpecsProps) {
  const t = useTranslations('car')

  const specs = [
    { icon: Calendar, label: t('year'), value: car.year },
    { icon: Gauge, label: t('driveType'), value: car.drive.toUpperCase() },
    { icon: Mountain, label: t('category'), value: formatCategory(car.category) },
    { icon: Fuel, label: t('fuel'), value: capitalize(car.fuel) },
    { icon: DoorOpen, label: t('doors'), value: car.doors },
    { icon: Users, label: t('passengers'), value: car.seats },
    { icon: Cog, label: t('transmission'), value: car.transmission === 'auto' ? 'Automatic' : 'Manual' },
    { icon: Briefcase, label: t('luggage'), value: car.luggage },
  ]

  const featureTags = car.feature_tags as string[]

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {specs.map((spec) => (
          <div key={spec.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <spec.icon className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-secondary">{spec.label}</p>
              <p className="text-sm font-semibold text-charcoal">{spec.value}</p>
            </div>
          </div>
        ))}
      </div>

      {featureTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {featureTags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function formatCategory(category: string): string {
  if (category === '4x4_offroad') return '4x4 / Offroad'
  return capitalize(category)
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
