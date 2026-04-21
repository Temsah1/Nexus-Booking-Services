import { AdminTopbar } from "@/components/admin/admin-topbar"
import { AnalyticsCharts } from "@/components/admin/analytics-charts"
import { KpiCards } from "@/components/admin/kpi-cards"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Button } from "@/components/ui/button"
import { CalendarRange, Download } from "lucide-react"

export const metadata = {
  title: "Analytics",
}

export default function AnalyticsAdminPage() {
  return (
    <>
      <AdminTopbar
        title="Analytics"
        description="Performance, revenue, and guest sentiment across the portfolio."
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <CalendarRange className="h-4 w-4" />
              Last 30 days
            </Button>
            <Button size="sm" className="gap-1.5">
              <Download className="h-4 w-4" />
              Export report
            </Button>
          </div>
        }
      />
      <main className="flex-1 p-6 flex flex-col gap-6">
        <ScrollReveal>
          <KpiCards />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <AnalyticsCharts />
        </ScrollReveal>
      </main>
    </>
  )
}
