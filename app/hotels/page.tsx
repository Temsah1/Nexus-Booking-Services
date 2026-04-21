import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HotelsExplorer } from "@/components/hotels/hotels-explorer"

export const metadata = {
  title: "All stays",
  description:
    "Browse the full Nexus Booking portfolio of boutique hotels, resorts, and heritage properties.",
}

// ISR: Regenerate page every 5 minutes for fresh data
export const revalidate = 300

export default function HotelsPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HotelsExplorer />
      </main>
      <SiteFooter />
    </div>
  )
}
