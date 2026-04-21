'use client'

import { useWishlist } from '@/contexts/wishlist-context'
import { hotels } from '@/lib/data'
import { HotelCard } from '@/components/hotel-card'
import { WishlistButton } from '@/components/ui/wishlist-button'
import { EmptyState } from './empty-state'

export function WishlistGrid() {
  const { wishlist } = useWishlist()

  const wishlistHotels = hotels.filter((hotel) =>
    wishlist.some((item) => item.hotelId === hotel.id)
  )

  if (wishlist.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {wishlistHotels.map((hotel) => (
        <div key={hotel.id} className="relative">
          <div className="absolute right-4 top-4 z-10">
            <WishlistButton hotelId={hotel.id} />
          </div>
          <HotelCard hotel={hotel} orientation="vertical" />
        </div>
      ))}
    </div>
  )
}
