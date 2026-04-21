import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BookingFlow } from "@/components/booking/booking-flow"
import { getHotel } from "@/lib/data"

export const metadata = {
  title: "Book your stay",
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const hotel = getHotel(slug)
  if (!hotel) notFound()

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <BookingFlow hotel={hotel} />
      </main>
      <SiteFooter />
    </div>
  )
}
