"use client"

import * as React from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { type Hotel } from "@/lib/data"
import { Plus } from "lucide-react"

interface HotelEditorProps {
  hotel?: Hotel | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (hotel: Hotel) => void
}

export function HotelEditor({ hotel, open, onOpenChange, onSave }: HotelEditorProps) {
  const [name, setName] = React.useState("")
  const [city, setCity] = React.useState("")
  const [country, setCountry] = React.useState("")
  const [pricePerNight, setPricePerNight] = React.useState("")
  const [rating, setRating] = React.useState("")
  const [tags, setTags] = React.useState("")
  const [amenities, setAmenities] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [heroImage, setHeroImage] = React.useState("")

  React.useEffect(() => {
    if (hotel) {
      setName(hotel.name)
      setCity(hotel.city)
      setCountry(hotel.country)
      setPricePerNight(String(hotel.pricePerNight))
      setRating(String(hotel.rating))
      setTags(hotel.tags.join(", "))
      setAmenities(hotel.amenities.join(", "))
      setDescription(hotel.description)
      setHeroImage(hotel.heroImage)
    } else {
      setName("")
      setCity("")
      setCountry("")
      setPricePerNight("")
      setRating("")
      setTags("")
      setAmenities("")
      setDescription("")
      setHeroImage("")
    }
  }, [hotel])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const newHotel: Hotel = {
      id: hotel?.id ?? `h_${Date.now()}`,
      slug: hotel?.slug ?? `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
      name: name || "New Hotel",
      city: city || "Unknown",
      country: country || "Unknown",
      rating: Number(rating) || 4.5,
      reviews: hotel?.reviews ?? 0,
      pricePerNight: Number(pricePerNight) || 0,
      currency: "USD",
      heroImage: heroImage || "/placeholder.svg",
      gallery: hotel?.gallery ?? [heroImage || "/placeholder.svg"],
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      amenities: amenities.split(",").map((item) => item.trim() as any).filter(Boolean),
      description: description || "",
      rooms: hotel?.rooms ?? [
        {
          id: `r_${Date.now()}`,
          name: "Standard room",
          description: "Comfortable room for two guests.",
          capacity: 2,
          bed: "1 Queen",
          pricePerNight: Number(pricePerNight) || 0,
          image: heroImage || "/placeholder.svg",
        },
      ],
    }

    onSave(newHotel)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{hotel ? "Edit hotel" : "Add new hotel"}</DialogTitle>
          <DialogDescription>
            Create or edit a hotel listing for the Nexus Booking admin panel.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="hotel-name">Hotel name</Label>
              <Input id="hotel-name" value={name} onChange={(event) => setName(event.target.value)} required />
            </div>
            <div>
              <Label htmlFor="hotel-city">City</Label>
              <Input id="hotel-city" value={city} onChange={(event) => setCity(event.target.value)} required />
            </div>
            <div>
              <Label htmlFor="hotel-country">Country</Label>
              <Input id="hotel-country" value={country} onChange={(event) => setCountry(event.target.value)} required />
            </div>
            <div>
              <Label htmlFor="hotel-price">Price per night</Label>
              <Input
                id="hotel-price"
                type="number"
                min="0"
                value={pricePerNight}
                onChange={(event) => setPricePerNight(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="hotel-rating">Rating</Label>
              <Input
                id="hotel-rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={rating}
                onChange={(event) => setRating(event.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="hotel-image">Hero image URL</Label>
              <Input id="hotel-image" value={heroImage} onChange={(event) => setHeroImage(event.target.value)} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="hotel-tags">Tags</Label>
              <Input id="hotel-tags" value={tags} onChange={(event) => setTags(event.target.value)} placeholder="Beachfront, Wellness" />
            </div>
            <div>
              <Label htmlFor="hotel-amenities">Amenities</Label>
              <Input id="hotel-amenities" value={amenities} onChange={(event) => setAmenities(event.target.value)} placeholder="Wifi, Spa, Pool" />
            </div>
          </div>

          <div>
            <Label htmlFor="hotel-description">Description</Label>
            <Textarea
              id="hotel-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              required
            />
          </div>

          <DialogFooter>
            <Button variant="ghost" type="button" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="gap-2">
              <Plus className="h-4 w-4" />
              {hotel ? "Update hotel" : "Add hotel"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
