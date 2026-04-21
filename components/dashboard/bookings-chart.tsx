'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const bookingsData = [
  { month: 'Jan', confirmed: 95, pending: 25, cancelled: 10 },
  { month: 'Feb', confirmed: 115, pending: 30, cancelled: 12 },
  { month: 'Mar', confirmed: 105, pending: 25, cancelled: 8 },
  { month: 'Apr', confirmed: 135, pending: 30, cancelled: 15 },
  { month: 'May', confirmed: 155, pending: 35, cancelled: 18 },
  { month: 'Jun', confirmed: 180, pending: 40, cancelled: 20 },
  { month: 'Jul', confirmed: 195, pending: 50, cancelled: 22 },
  { month: 'Aug', confirmed: 185, pending: 45, cancelled: 18 },
  { month: 'Sep', confirmed: 160, pending: 35, cancelled: 15 },
  { month: 'Oct', confirmed: 175, pending: 35, cancelled: 20 },
  { month: 'Nov', confirmed: 210, pending: 50, cancelled: 25 },
  { month: 'Dec', confirmed: 260, pending: 60, cancelled: 30 },
]

export function BookingsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Bookings by Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={bookingsData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="confirmed" fill="hsl(var(--success))" name="Confirmed" />
            <Bar dataKey="pending" fill="hsl(var(--warning))" name="Pending" />
            <Bar dataKey="cancelled" fill="hsl(var(--destructive))" name="Cancelled" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
