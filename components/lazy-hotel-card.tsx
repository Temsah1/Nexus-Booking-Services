'use client'

import dynamic from 'next/dynamic'

// Lazy load HotelCard component for code splitting
export const HotelCard = dynamic(
  () => import('@/components/hotel-card').then(mod => ({ default: mod.HotelCard })),
  {
    loading: () => (
      <div className="h-80 w-full animate-pulse rounded-xl bg-muted" />
    ),
    ssr: false, // Disable SSR for this component to reduce bundle size
  }
)
