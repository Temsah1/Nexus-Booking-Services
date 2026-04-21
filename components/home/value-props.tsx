import { BadgeCheck, BedDouble, Headset, Sparkles } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const items = [
  {
    icon: BadgeCheck,
    title: "Verified properties",
    body: "Every stay is personally inspected by our team and graded against a 120-point standard.",
  },
  {
    icon: Sparkles,
    title: "Concierge by default",
    body: "Private dining, transfers, and experiences — curated and confirmed before you land.",
  },
  {
    icon: BedDouble,
    title: "Best rate, always",
    body: "We match any publicly listed rate, and credit the difference to your next booking.",
  },
  {
    icon: Headset,
    title: "24/7 human support",
    body: "A real person, on any channel, within 60 seconds — in 14 languages.",
  },
]

export function ValueProps() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Why Nexus Booking
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
                Built like an operating system for great stays.
              </h2>
              <p className="mt-5 max-w-md text-pretty text-muted-foreground">
                We obsess over the 1% details that separate a good trip from a
                memorable one — so you don&apos;t have to.
              </p>
            </div>

            <ScrollReveal delay={0.2}>
              <div className="grid gap-6 sm:grid-cols-2">
                {items.map((item, index) => (
                  <ScrollReveal key={item.title} delay={0.1 * index} direction="up">
                    <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
