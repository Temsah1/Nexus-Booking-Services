"use client"

import * as React from "react"
import Link from "next/link"
import { format } from "date-fns"
import { CalendarDays, Heart, ShieldCheck, Star, UsersRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { type Hotel, convertCurrency, formatCurrency } from "@/lib/data"
import { useFavorites } from "@/hooks/use-favorites"
import { useLocale } from "@/contexts/locale-context"

export function BookingPanel({ hotel }: { hotel: Hotel }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorited = isFavorite(hotel.id)
  const { locale } = useLocale()
  const [dateRange, setDateRange] = React.useState<{
    from: Date | undefined
    to: Date | undefined
  }>({
    from: new Date(2026, 4, 18),
    to: new Date(2026, 4, 22),
  })
  const [guests, setGuests] = React.useState("2")

  const nights =
    dateRange.from && dateRange.to
      ? Math.max(
          1,
          Math.round(
            (dateRange.to.getTime() - dateRange.from.getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 1

  const convertedPrice = convertCurrency(hotel.pricePerNight, hotel.currency, locale.value)
  const subtotal = Math.round(convertedPrice * nights)
  const taxes = Math.round(subtotal * 0.12)
  const fees = Math.round(convertCurrency(45, hotel.currency, locale.value))
  const total = subtotal + taxes + fees

  const dateLabel =
    dateRange.from && dateRange.to
      ? `${format(dateRange.from, "MMM d")} – ${format(dateRange.to, "MMM d")}`
      : "Select dates"

  return (
    <aside className="sticky top-24">
      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-2xl font-semibold">
              {formatCurrency(convertedPrice, locale.value, { locale: locale.locale })}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                / night
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Incl. taxes & fees shown below
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs font-medium">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {hotel.rating.toFixed(1)}
          </div>
        </div>

        <div className="mt-5 divide-y divide-border rounded-xl border border-border">
          <Popover>
            <PopoverTrigger asChild>
              <button className="flex w-full items-center gap-3 px-3 py-3 text-left hover:bg-secondary/60">
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    Check in – out
                  </p>
                  <p className="text-sm">{dateLabel}</p>
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-auto p-0">
              <Calendar
                mode="range"
                numberOfMonths={2}
                selected={dateRange as any}
                onSelect={(r: any) => setDateRange(r ?? { from: undefined, to: undefined })}
                defaultMonth={dateRange.from}
              />
            </PopoverContent>
          </Popover>

          <div className="flex items-center gap-3 px-3 py-3">
            <UsersRound className="h-4 w-4 text-muted-foreground" />
            <div className="flex-1">
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Guests
              </p>
              <Select value={guests} onValueChange={setGuests}>
                <SelectTrigger className="h-auto border-0 bg-transparent p-0 text-sm shadow-none focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["1", "2", "3", "4", "5", "6"].map((g) => (
                    <SelectItem key={g} value={g}>
                      {g} {g === "1" ? "guest" : "guests"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Button size="lg" className="w-full" asChild>
            <Link href={`/hotels/${hotel.slug}/book`}>Book now</Link>
          </Button>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          <Button
            variant={favorited ? "secondary" : "outline"}
            size="sm"
            className="w-full gap-2"
            onClick={() => toggleFavorite(hotel.id)}
          >
            <Heart className="h-4 w-4" />
            {favorited ? "Saved to favorites" : "Save to favorites"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            You won&apos;t be charged yet unless you choose to pay now.
          </p>
        </div>

        <Separator className="my-5" />

        <dl className="flex flex-col gap-2 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">
              {formatCurrency(convertedPrice, locale.value, { locale: locale.locale })} × {nights} night
              {nights > 1 ? "s" : ""}
            </dt>
            <dd>{formatCurrency(subtotal, locale.value, { locale: locale.locale })}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Service fee</dt>
            <dd>{formatCurrency(fees, locale.value, { locale: locale.locale })}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Taxes</dt>
            <dd>{formatCurrency(taxes, locale.value, { locale: locale.locale })}</dd>
          </div>
          <Separator className="my-2" />
          <div className="flex items-center justify-between text-base font-semibold">
            <dt>Total</dt>
            <dd>{formatCurrency(total, locale.value, { locale: locale.locale })}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground">
        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
        <p>
          Free cancellation until 48 hours before arrival. Best-rate guarantee on every stay.
        </p>
      </div>
    </aside>
  )
}
