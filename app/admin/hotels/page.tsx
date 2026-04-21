import { AdminTopbar } from "@/components/admin/admin-topbar"
import { HotelsGrid } from "@/components/admin/hotels-grid"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export const metadata = {
  title: "Hotels",
}

export default function HotelsAdminPage() {
  return (
    <>
      <AdminTopbar
        title="Hotels"
        description="Manage your portfolio, inventory, and listings."
      />
      <main className="flex-1 p-6">
        <ScrollReveal>
          <HotelsGrid />
        </ScrollReveal>
      </main>
    </>
  )
}
