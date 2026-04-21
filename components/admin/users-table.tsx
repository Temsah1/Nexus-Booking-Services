"use client"

import { Mail, MoreHorizontal, Search } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { formatCurrency, formatDate, type User } from "@/lib/data"
import { useAdminData } from "@/hooks/use-admin-data"
import { cn } from "@/lib/utils"

const statusClass: Record<User["status"], string> = {
  Active: "bg-success/12 text-success-foreground ring-success/25",
  Invited: "bg-warning/15 text-warning-foreground ring-warning/25",
  Suspended: "bg-destructive/10 text-destructive ring-destructive/20",
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
}

export function UsersTable() {
  const { users, updateUserStatus } = useAdminData()

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search guests…" className="pl-9" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Segment</Button>
          <Button variant="outline" size="sm">Country</Button>
          <Button size="sm" className="gap-1.5">
            <Mail className="h-4 w-4" />
            Invite guest
          </Button>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-6">Guest</TableHead>
            <TableHead>Country</TableHead>
            <TableHead>Bookings</TableHead>
            <TableHead className="text-right">Lifetime value</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-10 pr-6" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((u) => (
            <TableRow key={u.id}>
              <TableCell className="pl-6">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-primary/12 text-primary flex items-center justify-center text-xs font-semibold">
                    {initials(u.name)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium">{u.name}</span>
                    <span className="text-xs text-muted-foreground">{u.email}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-sm">{u.country}</TableCell>
              <TableCell className="font-mono tabular-nums">{u.bookings}</TableCell>
              <TableCell className="text-right font-mono tabular-nums">
                {formatCurrency(u.lifetimeValue)}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {formatDate(u.joined)}
              </TableCell>
              <TableCell>
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
                    statusClass[u.status],
                  )}
                >
                  {u.status}
                </span>
              </TableCell>
              <TableCell className="pr-6">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View profile</DropdownMenuItem>
                    <DropdownMenuItem>Booking history</DropdownMenuItem>
                    <DropdownMenuItem>Send message</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => updateUserStatus(u.id, "Active")}>Set active</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => updateUserStatus(u.id, "Invited")}>Send invite</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => updateUserStatus(u.id, "Suspended")} className="text-destructive">
                      Suspend account
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
