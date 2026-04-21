import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { DashboardOverview } from "@/components/dashboard/overview"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { BookingsChart } from "@/components/dashboard/bookings-chart"
import { TopHotels } from "@/components/dashboard/top-hotels"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { MetricsCards } from "@/components/dashboard/metrics-cards"

export const metadata = {
  title: "Dashboard",
  description: "Admin dashboard overview",
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="font-serif text-4xl">Dashboard</h1>
            <p className="mt-2 text-muted-foreground">Overview of your booking performance</p>
          </div>

          <div className="space-y-6">
            <MetricsCards />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <RevenueChart />
              <BookingsChart />
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <TopHotels />
              <RecentActivity />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
