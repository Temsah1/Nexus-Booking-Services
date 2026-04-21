import { ArrowDownRight, ArrowUpRight, Building2, CalendarCheck2, DollarSign, XCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { formatCurrency, kpis } from "@/lib/data"
import { cn } from "@/lib/utils"

type Kpi = {
  label: string
  value: string
  delta: number
  suffix?: string
  icon: React.ComponentType<{ className?: string }>
  positiveIsGood: boolean
}

const items: Kpi[] = [
  {
    label: "Revenue (30d)",
    value: formatCurrency(kpis.revenue.value, kpis.revenue.currency),
    delta: kpis.revenue.delta,
    icon: DollarSign,
    positiveIsGood: true,
  },
  {
    label: "Bookings",
    value: kpis.bookings.value.toLocaleString(),
    delta: kpis.bookings.delta,
    icon: CalendarCheck2,
    positiveIsGood: true,
  },
  {
    label: "Active properties",
    value: kpis.hotels.value.toString(),
    delta: kpis.hotels.delta,
    suffix: " new",
    icon: Building2,
    positiveIsGood: true,
  },
  {
    label: "Cancellation rate",
    value: kpis.cancellations.value + "%",
    delta: kpis.cancellations.delta,
    icon: XCircle,
    positiveIsGood: false,
  },
]

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {items.map((kpi) => {
        const Icon = kpi.icon
        const positive = kpi.positiveIsGood ? kpi.delta >= 0 : kpi.delta <= 0
        const Arrow = kpi.delta >= 0 ? ArrowUpRight : ArrowDownRight
        return (
          <Card key={kpi.label} className="p-5">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {kpi.label}
                </p>
                <p className="font-serif text-3xl font-semibold tracking-tight">
                  {kpi.value}
                </p>
              </div>
              <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs">
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium ring-1 ring-inset",
                  positive
                    ? "bg-success/12 text-success-foreground ring-success/25"
                    : "bg-destructive/10 text-destructive ring-destructive/20",
                )}
              >
                <Arrow className="h-3 w-3" />
                {kpi.delta > 0 ? "+" : ""}
                {kpi.delta}
                {kpi.suffix ?? "%"}
              </span>
              <span className="text-muted-foreground">vs last period</span>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
