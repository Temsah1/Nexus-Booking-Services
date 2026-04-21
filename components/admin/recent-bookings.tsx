import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { bookings, formatCurrency, formatDate, statusColor } from "@/lib/data"
import { cn } from "@/lib/utils"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function RecentBookings() {
  const recent = bookings.slice(0, 6)
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-serif text-xl">Recent bookings</CardTitle>
        <Button variant="ghost" size="sm" asChild className="gap-1.5">
          <Link href="/admin/bookings">
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-6">Guest</TableHead>
              <TableHead>Hotel</TableHead>
              <TableHead>Check-in</TableHead>
              <TableHead>Nights</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="pr-6">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recent.map((b) => (
              <TableRow key={b.id}>
                <TableCell className="pl-6">
                  <div className="flex flex-col">
                    <span className="font-medium">{b.guest}</span>
                    <span className="text-xs text-muted-foreground">{b.id}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{b.hotel}</span>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {formatDate(b.checkIn)}
                </TableCell>
                <TableCell className="font-mono tabular-nums text-sm">{b.nights}</TableCell>
                <TableCell className="text-right font-mono tabular-nums">
                  {formatCurrency(b.total)}
                </TableCell>
                <TableCell className="pr-6">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
                      statusColor[b.status],
                    )}
                  >
                    {b.status}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
