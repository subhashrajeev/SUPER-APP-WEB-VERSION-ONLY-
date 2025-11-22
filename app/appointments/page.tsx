'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Plus, Calendar, MapPin, User, Clock } from 'lucide-react'
import { formatDate } from '@/lib/utils/format'

export default function AppointmentsPage() {
  const appointments = [
    {
      id: '1',
      client: 'Rajesh Kumar',
      type: 'site_visit',
      title: 'Kitchen Measurement',
      scheduledDate: '2024-01-20T10:00:00',
      duration: 60,
      location: 'Indiranagar, Bangalore',
      status: 'confirmed',
    },
    {
      id: '2',
      client: 'Priya Sharma',
      type: 'consultation',
      title: 'Wardrobe Design Discussion',
      scheduledDate: '2024-01-20T14:30:00',
      duration: 45,
      location: 'Office',
      status: 'scheduled',
    },
  ]

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      scheduled: 'warning',
      confirmed: 'success',
      completed: 'default',
      cancelled: 'danger',
      rescheduled: 'info',
    }
    return variants[status] || 'default'
  }

  return (
    <MainLayout
      title="Appointments"
      headerActions={
        <Button variant="primary" size="icon">
          <Plus size={24} />
        </Button>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-blue-600">4</p>
              <p className="text-sm text-gray-600 mt-1">Today</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-green-600">12</p>
              <p className="text-sm text-gray-600 mt-1">This Week</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">3</p>
              <p className="text-sm text-gray-600 mt-1">Pending</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-orange-600">45</p>
              <p className="text-sm text-gray-600 mt-1">This Month</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {appointments.map((apt) => (
            <Card key={apt.id} variant="elevated">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{apt.title}</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge variant={getStatusBadge(apt.status)}>{apt.status}</Badge>
                        <Badge variant="info">{apt.type.replace('_', ' ')}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-base">
                    <div className="flex items-center gap-2 text-gray-700">
                      <User size={18} />
                      <span>{apt.client}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar size={18} />
                      <span>{new Date(apt.scheduledDate).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Clock size={18} />
                      <span>{apt.duration} minutes</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin size={18} />
                      <span>{apt.location}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-4">
                    <Button variant="outline" size="sm" fullWidth>
                      Reschedule
                    </Button>
                    <Button variant="outline" size="sm" fullWidth>
                      Navigate
                    </Button>
                    <Button variant="primary" size="sm" fullWidth>
                      Complete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}
