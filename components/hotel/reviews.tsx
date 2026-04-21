import { Star } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

const breakdown = [
  { label: "Cleanliness", value: 98 },
  { label: "Service", value: 96 },
  { label: "Amenities", value: 92 },
  { label: "Location", value: 95 },
  { label: "Value", value: 89 },
]

const reviews = [
  {
    name: "Clara O.",
    date: "Mar 2026",
    rating: 5,
    body: "The aurora viewing deck was private and quiet — a perfect finale after the basalt spa. Front desk arranged an early departure for our northern-lights tour seamlessly.",
  },
  {
    name: "Jason V.",
    date: "Feb 2026",
    rating: 5,
    body: "Best hotel room I've ever slept in. Heated floors, blackout curtains, and a tub you could swim in. The tasting menu is worth flying for on its own.",
  },
  {
    name: "Priya K.",
    date: "Jan 2026",
    rating: 4,
    body: "Small complaint: the spa was fully booked on our only night. Otherwise impeccable — the staff remembered our names from day one.",
  },
]

export function Reviews({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
      <div>
        <div className="flex items-end gap-3">
          <span className="font-serif text-5xl leading-none">{rating.toFixed(1)}</span>
          <div>
            <div className="flex items-center gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.round(rating) ? "fill-current" : "opacity-30"}`}
                />
              ))}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{count.toLocaleString()} verified reviews</p>
          </div>
        </div>

        <ul className="mt-6 flex flex-col gap-3">
          {breakdown.map((b) => (
            <li key={b.label}>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{b.label}</span>
                <span className="font-medium">{(b.value / 20).toFixed(1)}</span>
              </div>
              <Progress value={b.value} className="mt-1.5 h-1.5" />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        {reviews.map((r) => (
          <article key={r.name} className="rounded-2xl border border-border bg-card p-5">
            <header className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{r.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.date}</p>
              </div>
              <div className="ml-auto flex items-center gap-0.5 text-accent">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
            </header>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
