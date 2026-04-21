/**
 * React Query Client for Frontend-Only Caching
 * Client-side data fetching with caching, deduplication, and background updates
 */

import { QueryClient } from '@tanstack/react-query'

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Cache data for 5 minutes, stale for 30 seconds
        staleTime: 30 * 1000,
        gcTime: 5 * 60 * 1000,
        // Retry failed requests 2 times
        retry: 2,
        // Don't refetch on window focus (better UX)
        refetchOnWindowFocus: false,
        // Refetch on reconnect
        refetchOnReconnect: true,
      },
      mutations: {
        // Retry failed mutations once
        retry: 1,
      },
    },
  })
}

// Query keys for consistent caching
export const queryKeys = {
  hotels: {
    all: ['hotels'] as const,
    list: (filters?: string) => ['hotels', 'list', filters] as const,
    featured: () => ['hotels', 'featured'] as const,
    bySlug: (slug: string) => ['hotels', 'bySlug', slug] as const,
  },
  bookings: {
    all: ['bookings'] as const,
    my: () => ['bookings', 'my'] as const,
    byId: (id: string) => ['bookings', 'byId', id] as const,
  },
  destinations: () => ['destinations'] as const,
}
