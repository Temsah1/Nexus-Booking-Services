"use client"

import * as React from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { allAmenities, formatCurrency, type Amenity } from "@/lib/data"

export type FiltersState = {
  query: string
  country: string
  priceRange: [number, number]
  minRating: number
  amenities: Amenity[]
}

const ratings = [5, 4.5, 4, 3.5]

export function FiltersSidebar({
  state,
  onChange,
  onReset,
  currency,
  maxPrice,
  countries,
}: {
  state: FiltersState
  onChange: (next: FiltersState) => void
  onReset: () => void
  currency: string
  maxPrice: number
  countries: string[]
}) {
  const step = Math.max(25, Math.round(maxPrice / 40))

  return (
    <aside className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" className="h-auto px-2 text-xs" onClick={onReset}>
          Reset
        </Button>
      </div>

      <Separator />

      <div className="space-y-3">
        <Label className="text-sm font-medium">Search stays</Label>
        <Input
          value={state.query}
          onChange={(event) => onChange({ ...state, query: event.target.value })}
          placeholder="Search hotel, city, or tag"
        />
      </div>

      <Separator />

      <div className="space-y-3">
        <Label className="text-sm font-medium">Country</Label>
        <Select value={state.country || "all"} onValueChange={(value) => onChange({ ...state, country: value === "all" ? "" : value })}>
          <SelectTrigger className="h-9 w-full">
            <SelectValue placeholder="All countries" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All countries</SelectItem>
            {countries.map((country) => (
              <SelectItem key={country} value={country}>
                {country}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div>
        <Label className="text-sm font-medium">Price per night</Label>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatCurrency(state.priceRange[0], currency)} – {formatCurrency(state.priceRange[1], currency)}
          {state.priceRange[1] === maxPrice && "+"}
        </p>
        <div className="mt-4 px-1">
          <Slider
            value={state.priceRange}
            onValueChange={(v) =>
              onChange({ ...state, priceRange: [v[0], v[1]] as [number, number] })
            }
            min={0}
            max={maxPrice}
            step={step}
            minStepsBetweenThumbs={1}
          />
        </div>
      </div>

      <Separator />

      <div>
        <Label className="text-sm font-medium">Guest rating</Label>
        <div className="mt-3 flex flex-col gap-2">
          {ratings.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onChange({ ...state, minRating: r })}
              className={`flex items-center justify-between rounded-md border px-3 py-2 text-sm transition-colors ${
                state.minRating === r
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border hover:border-foreground/20"
              }`}
            >
              <span>{r}+ stars</span>
              <span className="text-xs text-muted-foreground">
                {r === 5 ? "Exceptional" : r >= 4.5 ? "Superb" : r >= 4 ? "Very good" : "Good"}
              </span>
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <Label className="text-sm font-medium">Amenities</Label>
        <div className="mt-3 flex flex-col gap-2.5">
          {allAmenities.map((a) => {
            const checked = state.amenities.includes(a)
            const id = `amenity-${a.replace(/\s+/g, "-")}`
            return (
              <div key={a} className="flex items-center gap-3">
                <Checkbox
                  id={id}
                  checked={checked}
                  onCheckedChange={(c) => {
                    const next = c
                      ? [...state.amenities, a]
                      : state.amenities.filter((x) => x !== a)
                    onChange({ ...state, amenities: next })
                  }}
                />
                <Label htmlFor={id} className="text-sm font-normal">
                  {a}
                </Label>
              </div>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
