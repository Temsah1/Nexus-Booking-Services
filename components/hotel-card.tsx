"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, MapPin, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WishlistButton } from "@/components/ui/wishlist-button"
import { cn } from "@/lib/utils"
import { type Hotel, formatCurrency, convertCurrency } from "@/lib/data"
import { useWishlist } from "@/contexts/wishlist-context"
import { useLocale } from "@/contexts/locale-context"

export function HotelCard({
  hotel,
  className,
  orientation = "vertical",
}: {
  hotel: Hotel
  className?: string
  orientation?: "vertical" | "horizontal"
}) {
  const { isInWishlist } = useWishlist()
  const { locale } = useLocale()
  const displayPrice = convertCurrency(hotel.pricePerNight, hotel.currency, locale.value)

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/5",
        orientation === "horizontal" && "sm:flex sm:flex-row",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          orientation === "vertical"
            ? "aspect-[4/3] w-full"
            : "aspect-[4/3] sm:aspect-auto sm:w-[42%] sm:min-h-[240px]",
        )}
      >
        <Image
          src={hotel.heroImage || "/placeholder.svg"}
          alt={`${hotel.name} — ${hotel.city}, ${hotel.country}`}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {hotel.tags.slice(0, 2).map((t) => (
              <Badge
                key={t}
                className="rounded-full border-0 bg-background/90 text-[11px] font-medium text-foreground backdrop-blur"
              >
                {t}
              </Badge>
            ))}
          </div>
          <WishlistButton hotelId={hotel.id} size="sm" />
        </div>
      </div>

      <div
        className={cn(
          "flex flex-col gap-3 p-5",
          orientation === "horizontal" && "sm:flex-1 sm:p-6",
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              {hotel.city}, {hotel.country}
            </div>
            <h3 className="mt-1 text-pretty text-base font-semibold leading-snug">
              {hotel.name}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs font-medium">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {hotel.rating.toFixed(1)}
          </div>
        </div>

        {orientation === "horizontal" && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {hotel.description}
          </p>
        )}

        <div className="flex flex-wrap gap-1.5">
          {hotel.amenities.slice(0, 3).map((a) => (
            <span
              key={a}
              className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground"
            >
              {a}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
              +{hotel.amenities.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <p className="text-xs text-muted-foreground">
              {hotel.reviews.toLocaleString()} reviews
            </p>
            <p className="mt-0.5 text-lg font-semibold">
              {formatCurrency(displayPrice, locale.value, { locale: locale.locale })}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                / night
              </span>
            </p>
          </div>
          <Button size="sm" variant="secondary" asChild>
            <Link href={`/hotels/${hotel.slug}`}>View</Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
