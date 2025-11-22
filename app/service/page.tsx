'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Plus, Calendar, User, AlertCircle } from 'lucide-react'
import { formatDate } from '@/lib/utils/format'

export default function ServicePage() {
  const tickets = [
    {
      id: '1',
      ticketNumber: 'TKT-2401-001',
      client: 'Rajesh Kumar',
      type: 'warranty',
      priority: 'high',
      subject: 'Kitchen Cabinet Door Alignment Issue',
      status: 'open',
      createdAt: '2024-01-15',
      scheduledDate: '2024-01-20',
    },
    {
      id: '2',
      ticketNumber: 'TKT-2401-002',
      client: 'Priya Sharma',
      type: 'repair',
      priority: 'medium',
      subject: 'Wardrobe Lock Replacement',
      status: 'in_progress',
      createdAt: '2024-01-14',
      scheduledDate: '2024-01-18',
    },
  ]

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      open: 'danger',
      assigned: 'warning',
      in_progress: 'primary',
      on_hold: 'default',
      resolved: 'success',
      closed: 'default',
    }
    return variants[status] || 'default'
  }

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, any> = {
      low: 'default',
      medium: 'warning',
      high: 'danger',
      urgent: 'danger',
    }
    return variants[priority] || 'default'
  }

  return (
    <MainLayout
      title="Service Tickets"
      headerActions={
        <Button variant="primary" size="icon">
          <Plus size={24} />
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-red-600">6</p>
              <p className="text-sm text-gray-600 mt-1">Open</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-blue-600">4</p>
              <p className="text-sm text-gray-600 mt-1">In Progress</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-green-600">28</p>
              <p className="text-sm text-gray-600 mt-1">Resolved</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">3</p>
              <p className="text-sm text-gray-600 mt-1">Urgent</p>
            </CardContent>
          </Card>
        </div>

        {/* Tickets List */}
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <Card key={ticket.id} variant="elevated">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{ticket.ticketNumber}</p>
                      <h3 className="text-xl font-bold mt-1">{ticket.subject}</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge variant={getStatusBadge(ticket.status)}>
                          {ticket.status.replace('_', ' ')}
                        </Badge>
                        <Badge variant={getPriorityBadge(ticket.priority)}>
                          {ticket.priority}
                        </Badge>
                        <Badge variant="info">{ticket.type}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-base">
                    <div className="flex items-center gap-2 text-gray-700">
                      <User size={18} />
                      <span>{ticket.client}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar size={18} />
                      <span>Scheduled: {formatDate(ticket.scheduledDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <AlertCircle size={18} />
                      <span>Created: {formatDate(ticket.createdAt)}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-4">
                    <Button variant="outline" size="sm" fullWidth>
                      Assign
                    </Button>
                    <Button variant="outline" size="sm" fullWidth>
                      Schedule
                    </Button>
                    <Button variant="primary" size="sm" fullWidth>
                      View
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
