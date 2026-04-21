"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { channelMix, revenueSeries } from "@/lib/data"

const leadTime = [
  { week: "-8w", bookings: 42 },
  { week: "-7w", bookings: 56 },
  { week: "-6w", bookings: 78 },
  { week: "-5w", bookings: 91 },
  { week: "-4w", bookings: 118 },
  { week: "-3w", bookings: 142 },
  { week: "-2w", bookings: 178 },
  { week: "-1w", bookings: 204 },
]

const adrTrend = revenueSeries.map((r) => ({
  month: r.month,
  adr: Math.round(r.revenue / r.bookings),
  revpar: Math.round((r.revenue / r.bookings) * 0.82),
}))

const cfg: ChartConfig = {
  bookings: { label: "Bookings", color: "var(--chart-1)" },
  adr: { label: "ADR", color: "var(--chart-1)" },
  revpar: { label: "RevPAR", color: "var(--chart-2)" },
}

const pieColors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"]

const nps = [{ name: "nps", value: 72, fill: "var(--chart-1)" }]

export function AnalyticsCharts() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="font-serif text-xl">ADR &amp; RevPAR</CardTitle>
            <CardDescription>
              Average daily rate vs revenue per available room, last 7 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={cfg} className="h-[300px] w-full">
              <LineChart data={adrTrend} margin={{ left: 4, right: 12, top: 10 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} className="text-xs" />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v}`}
                  className="text-xs"
                  width={44}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="adr"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="revpar"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  strokeDasharray="4 4"
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-xl">Net promoter score</CardTitle>
            <CardDescription>Portfolio-wide, last 90 days</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <ChartContainer config={cfg} className="h-[220px] w-full">
              <RadialBarChart
                data={nps}
                innerRadius={80}
                outerRadius={110}
                startAngle={210}
                endAngle={-30}
              >
                <RadialBar dataKey="value" background cornerRadius={12} />
              </RadialBarChart>
            </ChartContainer>
            <div className="-mt-24 flex flex-col items-center">
              <span className="font-serif text-5xl font-semibold">72</span>
              <span className="text-xs text-muted-foreground">Excellent</span>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 w-full text-center">
              <NpsStat label="Promoters" value="78%" tone="success" />
              <NpsStat label="Passives" value="16%" tone="muted" />
              <NpsStat label="Detractors" value="6%" tone="destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="font-serif text-xl">Booking lead time</CardTitle>
            <CardDescription>
              Reservations made per week, relative to arrival
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={cfg} className="h-[280px] w-full">
              <AreaChart data={leadTime} margin={{ left: 4, right: 8, top: 10 }}>
                <defs>
                  <linearGradient id="leadFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="week" tickLine={false} axisLine={false} className="text-xs" />
                <YAxis tickLine={false} axisLine={false} className="text-xs" width={36} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="bookings"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  fill="url(#leadFill)"
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-xl">Acquisition mix</CardTitle>
            <CardDescription>Bookings by source</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={cfg} className="h-[220px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={channelMix}
                  dataKey="share"
                  nameKey="channel"
                  innerRadius={55}
                  outerRadius={90}
                  strokeWidth={2}
                  stroke="var(--background)"
                >
                  {channelMix.map((_, i) => (
                    <Cell key={i} fill={pieColors[i % pieColors.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {channelMix.map((c, i) => (
                <li key={c.channel} className="flex items-center gap-2 text-sm">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: pieColors[i % pieColors.length] }}
                  />
                  <span className="flex-1 truncate">{c.channel}</span>
                  <span className="font-mono tabular-nums text-muted-foreground">
                    {c.share}%
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function NpsStat({
  label,
  value,
  tone,
}: {
  label: string
  value: string
  tone: "success" | "muted" | "destructive"
}) {
  const toneClass =
    tone === "success"
      ? "text-success-foreground"
      : tone === "destructive"
        ? "text-destructive"
        : "text-muted-foreground"
  return (
    <div className="flex flex-col gap-0.5">
      <span className={`font-mono tabular-nums text-sm font-semibold ${toneClass}`}>
        {value}
      </span>
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
    </div>
  )
}
