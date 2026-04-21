"use client"

import { AdminTopbar } from "@/components/admin/admin-topbar"
import { KpiCards } from "@/components/admin/kpi-cards"
import { RevenueChart } from "@/components/admin/revenue-chart"
import { OccupancyChart } from "@/components/admin/occupancy-chart"
import { ChannelMix } from "@/components/admin/channel-mix"
import { RecentBookings } from "@/components/admin/recent-bookings"
import { TopHotels } from "@/components/admin/top-hotels"
import { ScrollReveal } from "@/components/scroll-reveal"
import { useAuth } from "@/contexts/auth-context"

export default function AdminOverviewPage() {
  const { user } = useAuth()
  const firstName = user?.email?.split('@')[0] || 'Admin'

  return (
    <>
      <AdminTopbar
        title={`Good afternoon, ${firstName}`}
        description="Here's what's happening across your portfolio today."
      />
      <main className="flex-1 p-6 flex flex-col gap-6">
        <ScrollReveal>
          <KpiCards />
        </ScrollReveal>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <ScrollReveal delay={0.1}>
              <RevenueChart />
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            <ChannelMix />
          </ScrollReveal>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <ScrollReveal>
            <OccupancyChart />
          </ScrollReveal>
          <div className="xl:col-span-2">
            <ScrollReveal delay={0.1}>
              <TopHotels />
            </ScrollReveal>
          </div>
        </div>
        <ScrollReveal delay={0.3}>
          <RecentBookings />
        </ScrollReveal>
      </main>
    </>
  )
}
