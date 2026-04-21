'use client'

import * as React from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { HotelCard } from '@/components/hotel-card'
import { hotels } from '@/lib/data'

interface VirtualHotelListProps {
  className?: string
}

export function VirtualHotelList({ className }: VirtualHotelListProps) {
  const parentRef = React.useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: hotels.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 350, // Estimated height of each hotel card
    overscan: 5, // Render 5 extra items above/below viewport
  })

  return (
    <div
      ref={parentRef}
      className={`h-screen overflow-auto ${className || ''}`}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
        }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => {
          const hotel = hotels[virtualItem.index]
          return (
            <div
              key={hotel.id}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${virtualItem.start}px)`,
              }}
            >
              <HotelCard hotel={hotel} orientation="vertical" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
