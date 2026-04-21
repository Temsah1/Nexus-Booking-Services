"use client"

import Image from "next/image"
import { BedDouble, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { type Room, formatCurrency } from "@/lib/data"
import { useLocale } from "@/contexts/locale-context"

export function RoomsList({
  rooms,
  slug,
  currency,
}: {
  rooms: Room[]
  slug: string
  currency: string
}) {
  const { locale } = useLocale()

  return (
    <div className="grid gap-4">
      {rooms.map((r) => (
        <article
          key={r.id}
          className="grid gap-4 overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-[200px_1fr_auto]"
        >
          <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[160px]">
            <Image
              src={r.image || "/placeholder.svg"}
              alt={r.name}
              fill
              sizes="(min-width: 640px) 200px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-2 p-4 sm:p-5">
            <h3 className="text-base font-semibold">{r.name}</h3>
            <p className="text-sm text-muted-foreground">{r.description}</p>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" /> Sleeps {r.capacity}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-3.5 w-3.5" /> {r.bed}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end justify-between gap-2 border-t border-border p-4 sm:border-l sm:border-t-0 sm:p-5">
            <div className="text-right">
              <p className="text-lg font-semibold">
                {formatCurrency(r.pricePerNight, locale.value, {
                  fromCurrency: currency,
                  locale: locale.locale,
                })}
              </p>
              <p className="text-xs text-muted-foreground">per night</p>
            </div>
            <Button size="sm" asChild>
              <a href={`/hotels/${slug}/book?room=${r.id}`}>Select</a>
            </Button>
          </div>
        </article>
      ))}
    </div>
  )
}
