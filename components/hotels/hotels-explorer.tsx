"use client"

import * as React from "react"
import { LayoutGrid, Rows3, SlidersHorizontal } from "lucide-react"
import { HotelCard } from "@/components/hotel-card"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { FiltersSidebar, type FiltersState } from "@/components/hotels/filters"
import { ScrollReveal } from "@/components/scroll-reveal"
import { convertCurrency, hotels } from "@/lib/data"
import { cn } from "@/lib/utils"
import { useLocale } from "@/contexts/locale-context"

const initialFilters: Omit<FiltersState, "priceRange"> = {
  query: "",
  country: "",
  minRating: 3.5,
  amenities: [],
}

type SortKey = "recommended" | "price-asc" | "price-desc" | "rating"

export function HotelsExplorer() {
  const { locale } = useLocale()
  const countryOptions = React.useMemo(
    () => Array.from(new Set(hotels.map((hotel) => hotel.country))).sort(),
    [],
  )

  const maxConvertedPrice = React.useMemo(() => {
    if (!hotels.length) return 1500
    return Math.max(
      1500,
      ...hotels.map((hotel) =>
        Math.round(convertCurrency(hotel.pricePerNight, hotel.currency, locale.value)),
      ),
    )
  }, [locale.value])

  const [filters, setFilters] = React.useState<FiltersState>({
    ...initialFilters,
    priceRange: [0, maxConvertedPrice],
  })
  const [sort, setSort] = React.useState<SortKey>("recommended")
  const [layout, setLayout] = React.useState<"grid" | "rows">("grid")

  const previousCurrency = React.useRef(locale.value)

  React.useEffect(() => {
    if (previousCurrency.current !== locale.value) {
      setFilters((current) => {
        const nextRange: [number, number] = [
          Math.max(
            0,
            Math.round(
              convertCurrency(
                current.priceRange[0],
                previousCurrency.current,
                locale.value,
              ),
            ),
          ),
          Math.max(
            0,
            Math.round(
              convertCurrency(
                current.priceRange[1],
                previousCurrency.current,
                locale.value,
              ),
            ),
          ),
        ]

        previousCurrency.current = locale.value

        return {
          ...current,
          priceRange: [
            Math.min(nextRange[0], maxConvertedPrice),
            Math.min(nextRange[1], maxConvertedPrice),
          ],
        }
      })
    }
  }, [locale.value, maxConvertedPrice])

  const resetFilters = () =>
    setFilters({
      ...initialFilters,
      priceRange: [0, maxConvertedPrice],
    })

  const filtered = React.useMemo(() => {
    let out = hotels.filter((hotel) => {
      const convertedPrice = convertCurrency(
        hotel.pricePerNight,
        hotel.currency,
        locale.value,
      )

      if (
        convertedPrice < filters.priceRange[0] ||
        convertedPrice > filters.priceRange[1]
      ) {
        return false
      }

      if (hotel.rating < filters.minRating) return false
      if (filters.country && hotel.country !== filters.country) return false

      if (filters.query.trim()) {
        const query = filters.query.trim().toLowerCase()
        const check = [hotel.name, hotel.city, hotel.country, ...hotel.tags]
          .join(" ")
          .toLowerCase()

        if (!check.includes(query)) return false
      }

      if (filters.amenities.length) {
        const has = filters.amenities.every((amenity) =>
          hotel.amenities.includes(amenity),
        )
        if (!has) return false
      }

      return true
    })

    if (sort === "price-asc")
      out = [...out].sort(
        (a, b) =>
          convertCurrency(a.pricePerNight, a.currency, locale.value) -
          convertCurrency(b.pricePerNight, b.currency, locale.value),
      )
    if (sort === "price-desc")
      out = [...out].sort(
        (a, b) =>
          convertCurrency(b.pricePerNight, b.currency, locale.value) -
          convertCurrency(a.pricePerNight, a.currency, locale.value),
      )
    if (sort === "rating") out = [...out].sort((a, b) => b.rating - a.rating)
    return out
  }, [filters, sort, locale.value])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ScrollReveal>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Stays worldwide
          </p>
          <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">
            {filtered.length} stay{filtered.length === 1 ? "" : "s"} match your search
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            Filter by price, star rating, and amenities to find a stay that fits
            the trip, the team, or the occasion.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="hidden lg:block">
          <FiltersSidebar
            state={filters}
            onChange={setFilters}
            onReset={resetFilters}
            currency={locale.value}
            maxPrice={maxConvertedPrice}
            countries={countryOptions}
          />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="p-4">
                  <FiltersSidebar
                    state={filters}
                    onChange={setFilters}
                    onReset={resetFilters}
                    currency={locale.value}
                    maxPrice={maxConvertedPrice}
                    countries={countryOptions}
                  />
                </div>
              </SheetContent>
            </Sheet>

            <span className="hidden text-sm text-muted-foreground md:inline">
              Sort by
            </span>
            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger className="h-9 w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">Recommended</SelectItem>
                <SelectItem value="price-asc">Price: low to high</SelectItem>
                <SelectItem value="price-desc">Price: high to low</SelectItem>
                <SelectItem value="rating">Top rated</SelectItem>
              </SelectContent>
            </Select>

            <div className="ml-auto flex items-center gap-1">
              <Button
                variant={layout === "grid" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => setLayout("grid")}
                aria-label="Grid view"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={layout === "rows" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => setLayout("rows")}
                aria-label="List view"
              >
                <Rows3 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <Empty className="mt-8">
              <EmptyHeader>
                <EmptyTitle>No stays match those filters</EmptyTitle>
                <EmptyDescription>
                  Try widening your price range or removing amenities.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={resetFilters}>Reset filters</Button>
              </EmptyContent>
            </Empty>
          ) : (
            <ScrollReveal delay={0.2}>
              <div
                className={cn(
                  "mt-6 gap-6",
                  layout === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2"
                    : "flex flex-col",
                )}
              >
                {filtered.map((h, index) => (
                  <ScrollReveal key={h.id} delay={0.05 * index}>
                    <HotelCard
                      hotel={h}
                      orientation={layout === "rows" ? "horizontal" : "vertical"}
                    />
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>
    </div>
  )
}
