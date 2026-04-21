"use client"

import * as React from "react"
import Image from "next/image"
import { MoreHorizontal, Plus, Search, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, type Hotel } from "@/lib/data"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { HotelEditor } from "@/components/admin/hotel-editor"
import { useAdminData } from "@/hooks/use-admin-data"

export function HotelsGrid() {
  const { hotels, addHotel, updateHotel } = useAdminData()
  const [editorOpen, setEditorOpen] = React.useState(false)
  const [editingHotel, setEditingHotel] = React.useState<Hotel | null>(null)

  function handleAddProperty() {
    setEditingHotel(null)
    setEditorOpen(true)
  }

  function handleEditProperty(hotel: Hotel) {
    setEditingHotel(hotel)
    setEditorOpen(true)
  }

  function handleSaveHotel(hotel: Hotel) {
    const existing = hotels.some((item) => item.id === hotel.id)
    if (existing) {
      updateHotel(hotel)
    } else {
      addHotel(hotel)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search properties…" className="pl-9" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Regions</Button>
          <Button variant="outline" size="sm">Status</Button>
          <Button size="sm" className="gap-1.5" onClick={handleAddProperty}>
            <Plus className="h-4 w-4" />
            Add property
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {hotels.map((h, i) => {
          const occupancy = 72 + ((i * 7) % 24)
          const revenue = h.pricePerNight * (70 + i * 5)
          return (
            <Card key={h.id} className="overflow-hidden p-0">
              <div className="relative aspect-[16/10]">
                <Image
                  src={h.heroImage || "/placeholder.svg"}
                  alt={h.name}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute left-3 top-3">
                  <Badge className="bg-background/90 text-foreground backdrop-blur ring-1 ring-border">
                    Live
                  </Badge>
                </div>
                <div className="absolute right-2 top-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="secondary" size="icon" className="h-8 w-8 bg-background/80 backdrop-blur">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEditProperty(h)}>
                        Edit property
                      </DropdownMenuItem>
                      <DropdownMenuItem>View bookings</DropdownMenuItem>
                      <DropdownMenuItem>Update inventory</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Pause</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              <CardContent className="p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-semibold leading-tight truncate">
                      {h.name}
                    </h3>
                    <p className="text-sm text-muted-foreground truncate">
                      {h.city}, {h.country}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-sm shrink-0">
                    <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                    <span className="font-medium">{h.rating}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 border-y border-border py-3">
                  <Stat label="ADR" value={formatCurrency(h.pricePerNight)} />
                  <Stat label="Occupancy" value={`${occupancy}%`} />
                  <Stat label="Revenue" value={formatCurrency(revenue)} />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{h.rooms.length} room types</span>
                  <Button variant="ghost" size="sm" className="h-8 px-2">
                    Manage
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
      <HotelEditor
        hotel={editingHotel}
        open={editorOpen}
        onOpenChange={setEditorOpen}
        onSave={handleSaveHotel}
      />
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="font-mono tabular-nums text-sm font-medium">{value}</span>
    </div>
  )
}
