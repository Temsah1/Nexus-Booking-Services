'use client'

import dynamic from 'next/dynamic'

// Lazy load FiltersSidebar component for code splitting
export const FiltersSidebar = dynamic(
  () => import('@/components/hotels/filters').then(mod => ({ default: mod.FiltersSidebar })),
  {
    loading: () => (
      <div className="h-96 animate-pulse rounded-xl bg-muted" />
    ),
    ssr: false,
  }
)
