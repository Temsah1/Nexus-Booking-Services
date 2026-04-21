"use client"

import { useMemo } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HotelCard } from "@/components/hotel-card"
import { hotels } from "@/lib/data"
import { useFavorites } from "@/hooks/use-favorites"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function FavoritesClient() {
  const { favorites } = useFavorites()
  const favoriteHotels = useMemo(
    () => hotels.filter((hotel) => favorites.includes(hotel.id)),
    [favorites],
  )

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Favorites
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                Your saved stays
              </h1>
            </div>
            <Button asChild>
              <Link href="/hotels">Browse more stays</Link>
            </Button>
          </div>

          {favoriteHotels.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {favoriteHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-border bg-card p-10 text-center">
              <p className="text-lg font-semibold">No favorites yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Save hotels with the heart icon while browsing to build your travel list.
              </p>
              <Button className="mt-6" asChild>
                <Link href="/hotels">Start browsing stays</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
