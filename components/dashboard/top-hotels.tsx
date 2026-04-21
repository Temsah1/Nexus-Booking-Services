'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Star, MapPin, TrendingUp } from 'lucide-react'
import { hotels } from '@/lib/data'
import { formatCurrency } from '@/lib/data'

const topHotels = hotels.slice(0, 5).map((hotel) => ({
  ...hotel,
  bookings: Math.floor(Math.random() * 200) + 50,
  revenue: hotel.pricePerNight * (Math.floor(Math.random() * 50) + 20),
}))

export function TopHotels() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Top Performing Hotels
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topHotels.map((hotel, index) => (
            <div key={hotel.id} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-semibold text-primary">
                #{index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold truncate">{hotel.name}</h4>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {hotel.city}, {hotel.country}
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold">{hotel.bookings} bookings</div>
                <div className="text-xs text-muted-foreground">
                  {formatCurrency(hotel.revenue, 'USD')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
