import {
  Bath,
  BriefcaseBusiness,
  Bus,
  CarFront,
  Dog,
  Dumbbell,
  PawPrint,
  Sparkles,
  Utensils,
  Waves,
  Wifi,
  Wine,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { Amenity } from "@/lib/data"

const icons: Record<Amenity, LucideIcon> = {
  Wifi: Wifi,
  Pool: Waves,
  Spa: Sparkles,
  Gym: Dumbbell,
  Restaurant: Utensils,
  Bar: Wine,
  Parking: CarFront,
  "Pet friendly": PawPrint,
  "Airport shuttle": Bus,
  "Beach access": Waves,
  "Business center": BriefcaseBusiness,
  "Room service": Bath,
}

export function AmenitiesGrid({ amenities }: { amenities: Amenity[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
      {amenities.map((a) => {
        const Icon = icons[a] || Dog
        return (
          <div key={a} className="flex items-center gap-3">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
              <Icon className="h-4 w-4 text-foreground" />
            </div>
            <span className="text-sm">{a}</span>
          </div>
        )
      })}
    </div>
  )
}
