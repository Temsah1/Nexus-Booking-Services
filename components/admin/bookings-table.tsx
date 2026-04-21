"use client"

import { useMemo, useState } from "react"
import {
  Download,
  Filter,
  MoreHorizontal,
  Search,
  SlidersHorizontal,
} from "lucide-react"
import { bookings, formatCurrency, formatDate, statusColor, type Booking } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const statuses: Booking["status"][] = [
  "Confirmed",
  "Pending",
  "Checked-in",
  "Completed",
  "Cancelled",
]

export function BookingsTable() {
  const [query, setQuery] = useState("")
  const [tab, setTab] = useState<"all" | Booking["status"]>("all")
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      if (tab !== "all" && b.status !== tab) return false
      if (!query) return true
      const q = query.toLowerCase()
      return (
        b.guest.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.hotel.toLowerCase().includes(q) ||
        b.email.toLowerCase().includes(q)
      )
    })
  }, [query, tab])

  const counts = useMemo(() => {
    return statuses.reduce<Record<string, number>>(
      (acc, s) => {
        acc[s] = bookings.filter((b) => b.status === s).length
        return acc
      },
      { all: bookings.length },
    )
  }, [])

  const allSelected = selected.length === filtered.length && filtered.length > 0
  const toggleAll = () =>
    setSelected(allSelected ? [] : filtered.map((b) => b.id))
  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    )

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
        <ToggleGroup
          type="single"
          value={tab}
          onValueChange={(v) => v && setTab(v as typeof tab)}
          className="flex flex-wrap gap-1"
        >
          <ToggleGroupItem value="all" className="gap-2 data-[state=on]:bg-primary/10 data-[state=on]:text-primary">
            All
            <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-mono">
              {counts.all}
            </span>
          </ToggleGroupItem>
          {statuses.map((s) => (
            <ToggleGroupItem
              key={s}
              value={s}
              className="gap-2 data-[state=on]:bg-primary/10 data-[state=on]:text-primary"
            >
              {s}
              <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-mono">
                {counts[s] ?? 0}
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bookings…"
              className="pl-9 w-full md:w-64"
            />
          </div>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button variant="ghost" size="icon">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-12 pl-6">
              <Checkbox checked={allSelected} onCheckedChange={toggleAll} aria-label="Select all" />
            </TableHead>
            <TableHead>Booking</TableHead>
            <TableHead>Guest</TableHead>
            <TableHead>Hotel</TableHead>
            <TableHead>Stay</TableHead>
            <TableHead>Nights</TableHead>
            <TableHead className="text-right">Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-10 pr-6" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((b) => (
            <TableRow key={b.id} data-state={selected.includes(b.id) ? "selected" : undefined}>
              <TableCell className="pl-6">
                <Checkbox
                  checked={selected.includes(b.id)}
                  onCheckedChange={() => toggle(b.id)}
                  aria-label={`Select ${b.id}`}
                />
              </TableCell>
              <TableCell className="font-mono text-xs">{b.id}</TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">{b.guest}</span>
                  <span className="text-xs text-muted-foreground">{b.email}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="text-sm">{b.hotel}</span>
                  <span className="text-xs text-muted-foreground">{b.room}</span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                {formatDate(b.checkIn)} — {formatDate(b.checkOut)}
              </TableCell>
              <TableCell className="font-mono tabular-nums">{b.nights}</TableCell>
              <TableCell className="text-right font-mono tabular-nums">
                {formatCurrency(b.total)}
              </TableCell>
              <TableCell>
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
                    statusColor[b.status],
                  )}
                >
                  {b.status}
                </span>
              </TableCell>
              <TableCell className="pr-6">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>View booking</DropdownMenuItem>
                    <DropdownMenuItem>Message guest</DropdownMenuItem>
                    <DropdownMenuItem>Modify dates</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      Cancel booking
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between border-t border-border px-6 py-3 text-sm text-muted-foreground">
        <span>
          Showing <span className="font-medium text-foreground">{filtered.length}</span> of{" "}
          {bookings.length} bookings
        </span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </Card>
  )
}
