'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { CarPhoto } from '@/lib/supabase/types'

interface PhotoGalleryProps {
  photos: CarPhoto[]
  alt: string
}

export default function PhotoGallery({ photos, alt }: PhotoGalleryProps) {
  const sorted = [...photos].sort((a, b) => a.sort_order - b.sort_order)
  const [activeIndex, setActiveIndex] = useState(0)

  if (sorted.length === 0) {
    return (
      <div className="bg-gray-100 rounded-2xl h-64 sm:h-96 flex items-center justify-center text-gray-400">
        No photos available
      </div>
    )
  }

  return (
    <div>
      <div className="relative rounded-2xl overflow-hidden h-64 sm:h-96 bg-gray-100">
        <Image
          src={sorted[activeIndex].url}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 65vw"
          priority
        />
      </div>

      {sorted.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
          {sorted.map((photo, index) => (
            <button
              key={photo.id}
              onClick={() => setActiveIndex(index)}
              className={`relative w-20 h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                index === activeIndex ? 'border-primary' : 'border-transparent'
              }`}
            >
              <Image
                src={photo.url}
                alt={`${alt} ${index + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
