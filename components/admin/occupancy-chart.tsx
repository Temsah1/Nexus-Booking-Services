"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { occupancySeries } from "@/lib/data"

const config: ChartConfig = {
  occupancy: { label: "Occupancy", color: "var(--chart-1)" },
}

export function OccupancyChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-xl">Occupancy</CardTitle>
        <CardDescription>Current week · portfolio average</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-[280px] w-full">
          <BarChart data={occupancySeries} margin={{ left: 4, right: 8, top: 10 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} className="text-xs" />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
              className="text-xs"
              width={40}
            />
            <ChartTooltip
              cursor={{ fill: "color-mix(in oklab, var(--muted) 60%, transparent)" }}
              content={<ChartTooltipContent />}
            />
            <Bar dataKey="occupancy" fill="var(--chart-1)" radius={[8, 8, 2, 2]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
