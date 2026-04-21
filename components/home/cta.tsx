import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/scroll-reveal"

export function CTA() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-primary p-10 text-primary-foreground sm:p-16">
            <div className="absolute inset-0 bg-grid opacity-[0.06]" />
            <div className="relative grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/70">
                  For hotel operators
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
                  One dashboard for every booking, every room, every night.
                </h2>
                <p className="mt-5 max-w-xl text-primary-foreground/80">
                  Manage inventory, analyze performance, and close more direct
                  bookings. Trusted by 1,400+ boutique operators.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 md:items-end">
                <Button variant="secondary" size="lg" asChild>
                  <Link href="/admin">
                    Open the admin demo <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <p className="text-xs text-primary-foreground/70">
                  No credit card. Free up to 5 rooms.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
