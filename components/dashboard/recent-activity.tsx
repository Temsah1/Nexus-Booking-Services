'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Clock, CheckCircle, XCircle, AlertCircle, Star } from 'lucide-react'

const activities = [
  {
    id: 1,
    type: 'booking',
    status: 'confirmed',
    message: 'New booking confirmed at Aurora Grand Reykjavík',
    time: '2 minutes ago',
    icon: CheckCircle,
    iconColor: 'text-green-500',
  },
  {
    id: 2,
    type: 'payment',
    status: 'completed',
    message: 'Payment received for booking #1245',
    time: '15 minutes ago',
    icon: CheckCircle,
    iconColor: 'text-green-500',
  },
  {
    id: 3,
    type: 'booking',
    status: 'pending',
    message: 'New booking request at Palazzo Celeste',
    time: '32 minutes ago',
    icon: AlertCircle,
    iconColor: 'text-yellow-500',
  },
  {
    id: 4,
    type: 'cancellation',
    status: 'cancelled',
    message: 'Booking cancelled at Saikai Ryokan',
    time: '1 hour ago',
    icon: XCircle,
    iconColor: 'text-red-500',
  },
  {
    id: 5,
    type: 'review',
    status: 'new',
    message: 'New 5-star review submitted for The Dunes Tulum',
    time: '2 hours ago',
    icon: Star,
    iconColor: 'text-blue-500',
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`mt-0.5 ${activity.iconColor}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">{activity.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
