import { Star } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const logos = ["AIRLUX", "VOYAGER", "MARISOL", "NORTHBAY", "CÉLESTE", "HOTELIER"]

export function Testimonial() {
  return (
    <section className="border-t border-border bg-secondary/30 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="inline-flex items-center gap-1 text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <blockquote className="mt-6 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
            <span aria-hidden="true" className="text-primary">&ldquo;</span>
            Nexus Booking replaced six tools and a half-dozen spreadsheets. Our
            occupancy is up 18% and our team finally has their weekends back.
            <span aria-hidden="true" className="text-primary">&rdquo;</span>
          </blockquote>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="mt-6 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Léa Marchetti</p>
            <p>Director of Operations · Céleste Collection (27 properties)</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="mt-14 grid grid-cols-2 gap-y-6 opacity-70 sm:grid-cols-3 md:grid-cols-6">
            {logos.map((l, index) => (
              <ScrollReveal key={l} delay={0.05 * index}>
                <span className="text-center font-mono text-xs tracking-[0.2em] text-muted-foreground">
                  {l}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
