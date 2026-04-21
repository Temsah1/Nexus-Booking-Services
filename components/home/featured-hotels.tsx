import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HotelCard } from "@/components/hotel-card"
import { ScrollReveal } from "@/components/scroll-reveal"
import { hotels } from "@/lib/data"

export function FeaturedHotels() {
  const featured = hotels.slice(0, 6)
  return (
    <section className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Editor&apos;s selection
              </p>
              <h2 className="mt-3 max-w-2xl text-balance font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
                Places we&apos;d book for <em className="italic text-primary">ourselves</em>.
              </h2>
            </div>
            <Button variant="ghost" className="self-start sm:self-end" asChild>
              <Link href="/hotels">
                Browse all stays <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((h, index) => (
              <ScrollReveal key={h.id} delay={0.1 * index}>
                <HotelCard hotel={h} />
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
