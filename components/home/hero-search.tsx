"use client"

import * as React from "react"
import Link from "next/link"
import { format } from "date-fns"
import { CalendarDays, MapPin, Search, UsersRound } from "lucide-react"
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
import { cn } from "@/lib/utils"

const destinations = [
  "Reykjavík, Iceland",
  "Florence, Italy",
  "Kyoto, Japan",
  "Tulum, Mexico",
  "New York, USA",
  "Marrakech, Morocco",
]

export function HeroSearch() {
  const [location, setLocation] = React.useState(destinations[1])
  const [dateRange, setDateRange] = React.useState<{
    from: Date | undefined
    to: Date | undefined
  }>({
    from: new Date(2026, 4, 18),
    to: new Date(2026, 4, 22),
  })
  const [guests, setGuests] = React.useState("2")

  const dateLabel =
    dateRange.from && dateRange.to
      ? `${format(dateRange.from, "MMM d")} – ${format(dateRange.to, "MMM d")}`
      : "Select dates"

  return (
    <div className="relative mx-auto w-full max-w-4xl rounded-2xl border border-border bg-card/95 p-2 shadow-2xl shadow-primary/5 backdrop-blur">
      <div className="grid grid-cols-1 items-stretch gap-1 md:grid-cols-[1.4fr_1.6fr_1fr_auto]">
        {/* Location */}
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger
            aria-label="Destination"
            className="h-auto min-h-14 justify-start rounded-xl border-0 bg-transparent px-4 py-2.5 text-left shadow-none hover:bg-secondary/60 focus:ring-0 data-[size=default]:h-auto"
          >
            <div className="flex w-full items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />
              <div className="flex flex-col">
                <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Where
                </span>
                <SelectValue placeholder="Where to?" />
              </div>
            </div>
          </SelectTrigger>
          <SelectContent>
            {destinations.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Separator orientation="vertical" className="hidden h-10 self-center md:block" />

        {/* Dates */}
        <Popover>
          <PopoverTrigger asChild>
            <button
              className={cn(
                "flex min-h-14 w-full items-start gap-3 rounded-xl px-4 py-2.5 text-left transition-colors hover:bg-secondary/60",
              )}
            >
              <CalendarDays className="mt-0.5 h-4 w-4 text-muted-foreground" />
              <div className="flex flex-col">
                <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  When
                </span>
                <span className="text-sm">{dateLabel}</span>
              </div>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="range"
              numberOfMonths={2}
              selected={dateRange as any}
              onSelect={(r: any) => setDateRange(r ?? { from: undefined, to: undefined })}
              defaultMonth={dateRange.from}
            />
          </PopoverContent>
        </Popover>

        <Separator orientation="vertical" className="hidden h-10 self-center md:block" />

        {/* Guests */}
        <Select value={guests} onValueChange={setGuests}>
          <SelectTrigger
            aria-label="Guests"
            className="h-auto min-h-14 justify-start rounded-xl border-0 bg-transparent px-4 py-2.5 text-left shadow-none hover:bg-secondary/60 focus:ring-0 data-[size=default]:h-auto"
          >
            <div className="flex w-full items-start gap-3">
              <UsersRound className="mt-0.5 h-4 w-4 text-muted-foreground" />
              <div className="flex flex-col">
                <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Guests
                </span>
                <SelectValue />
              </div>
            </div>
          </SelectTrigger>
          <SelectContent>
            {["1", "2", "3", "4", "5", "6+"].map((g) => (
              <SelectItem key={g} value={g}>
                {g} {g === "1" ? "guest" : "guests"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="p-1 md:p-0 md:pr-1 md:self-center">
          <Button size="lg" className="w-full rounded-xl md:w-auto" asChild>
            <Link href="/hotels">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
