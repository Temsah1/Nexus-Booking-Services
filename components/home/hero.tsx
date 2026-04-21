import Image from "next/image"
import { HeroSearch } from "@/components/home/hero-search"
import { ScrollReveal } from "@/components/scroll-reveal"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[640px] w-full sm:h-[720px]">
        <Image
          src="/hero-infinity-pool-cliff.jpg"
          alt="A luxury infinity pool overlooking the Mediterranean at golden hour"
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          quality={85}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/10 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />
      </div>

      <div className="absolute inset-0 flex flex-col">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center px-4 pt-28 sm:px-6 lg:px-8">
          <ScrollReveal delay={0.1}>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              New · 42 boutique stays added this week
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <h1 className="max-w-3xl text-balance font-serif text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              Stays, curated with the care of a <em className="italic text-primary">private concierge</em>.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <p className="mt-5 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
              Discover a hand-picked portfolio of boutique hotels, heritage
              palazzos, and beachfront villas — booked in seconds, managed in one
              place.
            </p>
          </ScrollReveal>
        </div>

        <div className="w-full pb-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal delay={0.4}>
              <HeroSearch />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
