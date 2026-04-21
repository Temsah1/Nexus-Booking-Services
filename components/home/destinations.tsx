import Image from "next/image"
import Link from "next/link"
import { ScrollReveal } from "@/components/scroll-reveal"

const items = [
  {
    name: "Santorini",
    country: "Greece",
    count: 38,
    image: "/destination-santorini.jpg",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    count: 24,
    image: "/destination-alps.jpg",
  },
  {
    name: "Maldives",
    country: "Indian Ocean",
    count: 19,
    image: "/destination-maldives.jpg",
  },
  {
    name: "Tokyo",
    country: "Japan",
    count: 56,
    image: "/destination-tokyo.jpg",
  },
]

export function Destinations() {
  return (
    <section className="border-t border-border bg-secondary/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Where to next
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
              Destinations we&apos;re loving right now.
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {items.map((d, index) => (
              <ScrollReveal key={d.name} delay={0.1 * index} direction="up">
                <Link
                  href="/hotels"
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-border"
                >
                  <Image
                    src={d.image || "/placeholder.svg"}
                    alt={`${d.name}, ${d.country}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-xs text-white/70">{d.country}</p>
                    <div className="mt-0.5 flex items-end justify-between">
                      <h3 className="font-serif text-2xl leading-none">{d.name}</h3>
                      <span className="text-xs text-white/80">{d.count} stays</span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
