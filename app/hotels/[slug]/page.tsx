import { notFound } from "next/navigation"
import Link from "next/link"
import { ChevronRight, MapPin, Share2, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Gallery } from "@/components/hotel/gallery"
import { BookingPanel } from "@/components/hotel/booking-panel"
import { AmenitiesGrid } from "@/components/hotel/amenities-grid"
import { Reviews } from "@/components/hotel/reviews"
import { RoomsList } from "@/components/hotel/rooms-list"
import { ScrollReveal } from "@/components/scroll-reveal"
import { getHotel, hotels } from "@/lib/data"

export function generateStaticParams() {
  return hotels.map((h) => ({ slug: h.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const hotel = getHotel(slug)
  if (!hotel) return {}
  return {
    title: hotel.name,
    description: hotel.description,
  }
}

export default async function HotelDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const hotel = getHotel(slug)
  if (!hotel) notFound()

  const images = [hotel.heroImage, ...hotel.gallery]

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <Link href="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/hotels" className="hover:text-foreground">Stays</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="truncate text-foreground">{hotel.name}</span>
          </nav>

          <ScrollReveal delay={0.1}>
            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {hotel.tags.map((t) => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="rounded-full text-[11px]"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
                <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
                  {hotel.name}
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-medium text-foreground">{hotel.rating.toFixed(1)}</span>
                    <span>({hotel.reviews.toLocaleString()} reviews)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" /> {hotel.city}, {hotel.country}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" /> Share
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0.2}>
            <Gallery images={images} alt={hotel.name} />
          </ScrollReveal>
        </div>

        <div className="mx-auto mt-10 grid max-w-7xl gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-[1fr_380px] lg:gap-12 lg:px-8">
          <div className="flex flex-col gap-12">
            <ScrollReveal delay={0.3}>
              <section>
                <h2 className="text-lg font-semibold">About this stay</h2>
                <p className="mt-3 max-w-2xl text-pretty text-muted-foreground">
                  {hotel.description}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                  {hotel.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-xl border border-border bg-card p-4 text-sm"
                    >
                      <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Highlight
                      </span>
                      <span className="mt-1 block">{h}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </ScrollReveal>

            <Separator />

            <ScrollReveal delay={0.4}>
              <section>
                <h2 className="text-lg font-semibold">What this place offers</h2>
                <div className="mt-5">
                  <AmenitiesGrid amenities={hotel.amenities} />
                </div>
              </section>
            </ScrollReveal>

            <Separator />

            <ScrollReveal delay={0.5}>
              <section>
                <div className="flex items-baseline justify-between">
                  <h2 className="text-lg font-semibold">Rooms & suites</h2>
                  <p className="text-xs text-muted-foreground">
                    {hotel.rooms.length} available
                  </p>
                </div>
                <div className="mt-5">
                  <RoomsList rooms={hotel.rooms} slug={hotel.slug} currency={hotel.currency} />
                </div>
              </section>
            </ScrollReveal>

            <Separator />

            <ScrollReveal delay={0.6}>
              <section>
                <h2 className="text-lg font-semibold">Guest reviews</h2>
                <div className="mt-5">
                  <Reviews rating={hotel.rating} count={hotel.reviews} />
                </div>
              </section>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.7}>
            <BookingPanel hotel={hotel} />
          </ScrollReveal>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
