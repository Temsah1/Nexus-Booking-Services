import { AdminTopbar } from "@/components/admin/admin-topbar"
import { BookingsTable } from "@/components/admin/bookings-table"
import { ScrollReveal } from "@/components/scroll-reveal"

export const metadata = {
  title: "Bookings",
}

export default function BookingsAdminPage() {
  return (
    <>
      <AdminTopbar
        title="Bookings"
        description="Every reservation across every property in one place."
      />
      <main className="flex-1 p-6">
        <ScrollReveal>
          <BookingsTable />
        </ScrollReveal>
      </main>
    </>
  )
}
