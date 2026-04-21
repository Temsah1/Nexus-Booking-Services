import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/home/hero"
import { FeaturedHotels } from "@/components/home/featured-hotels"
import { Destinations } from "@/components/home/destinations"
import { ValueProps } from "@/components/home/value-props"
import { Testimonial } from "@/components/home/testimonial"
import { CTA } from "@/components/home/cta"

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader variant="transparent" />
      <main className="flex-1">
        <Hero />
        <FeaturedHotels />
        <Destinations />
        <ValueProps />
        <Testimonial />
        <CTA />
      </main>
      <SiteFooter />
    </div>
  )
}
