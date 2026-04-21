'use client'

import dynamic from 'next/dynamic'

// Lazy load FeaturedHotels component for code splitting
export const FeaturedHotels = dynamic(
  () => import('@/components/home/featured-hotels').then(mod => ({ default: mod.FeaturedHotels })),
  {
    loading: () => (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-96 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    ),
  }
)
