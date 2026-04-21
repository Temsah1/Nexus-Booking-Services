import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BookingList } from "@/components/booking/booking-list"

export const metadata = {
  title: "My Bookings",
  description: "View and manage your hotel bookings",
}

export default function BookingsPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="mb-8 font-serif text-4xl">My Bookings</h1>
          <BookingList />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
