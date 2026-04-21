import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { channelMix } from "@/lib/data"

const chartColors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"]

export function ChannelMix() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-xl">Booking channels</CardTitle>
        <CardDescription>Share of reservations in the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
          {channelMix.map((c, i) => (
            <div
              key={c.channel}
              style={{
                width: `${c.share}%`,
                backgroundColor: chartColors[i % chartColors.length],
              }}
              aria-label={`${c.channel}: ${c.share}%`}
            />
          ))}
        </div>
        <ul className="mt-5 flex flex-col gap-3">
          {channelMix.map((c, i) => (
            <li key={c.channel} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: chartColors[i % chartColors.length] }}
                />
                <span className="font-medium">{c.channel}</span>
              </div>
              <span className="font-mono tabular-nums text-muted-foreground">
                {c.share}%
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
