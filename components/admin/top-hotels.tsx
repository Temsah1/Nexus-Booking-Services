import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { hotels, formatCurrency } from "@/lib/data"

export function TopHotels() {
  const ranked = [...hotels]
    .map((h, i) => ({
      ...h,
      revenue: Math.round(h.pricePerNight * (80 - i * 6)),
      nights: 80 - i * 6,
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-xl">Top performing properties</CardTitle>
        <CardDescription>Ranked by gross bookings value this month</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col divide-y divide-border -my-3">
          {ranked.map((h, i) => (
            <li key={h.id} className="flex items-center gap-4 py-3">
              <span className="font-mono text-xs text-muted-foreground w-5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative h-10 w-14 overflow-hidden rounded-md shrink-0">
                <Image
                  src={h.heroImage || "/placeholder.svg"}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate">{h.name}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {h.city}, {h.country}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono tabular-nums text-sm font-medium">
                  {formatCurrency(h.revenue)}
                </p>
                <p className="text-xs text-muted-foreground">{h.nights} nights</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
