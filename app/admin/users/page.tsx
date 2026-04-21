import { AdminTopbar } from "@/components/admin/admin-topbar"
import { UsersTable } from "@/components/admin/users-table"
import { ScrollReveal } from "@/components/scroll-reveal"

export const metadata = {
  title: "Guests",
}

export default function UsersAdminPage() {
  return (
    <>
      <AdminTopbar
        title="Guests"
        description="A complete view of every traveler in your portfolio."
      />
      <main className="flex-1 p-6">
        <ScrollReveal>
          <UsersTable />
        </ScrollReveal>
      </main>
    </>
  )
}
