'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Plus, User, CheckCircle } from 'lucide-react'

export default function StaffPage() {
  const tasks = [
    {
      id: '1',
      title: 'Complete kitchen installation at Rajesh\'s home',
      assignedTo: 'Kumar (Carpenter)',
      dueDate: '2024-01-20',
      priority: 'high',
      status: 'in_progress',
      project: 'PRJ-2401-001',
    },
    {
      id: '2',
      title: 'Wardrobe final touches',
      assignedTo: 'Ramesh (Carpenter)',
      dueDate: '2024-01-18',
      priority: 'medium',
      status: 'pending',
      project: 'PRJ-2401-002',
    },
  ]

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, any> = {
      low: 'default',
      medium: 'warning',
      high: 'danger',
      urgent: 'danger',
    }
    return variants[priority] || 'default'
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      pending: 'warning',
      in_progress: 'primary',
      completed: 'success',
      cancelled: 'default',
    }
    return variants[status] || 'default'
  }

  return (
    <MainLayout
      title="Staff & Tasks"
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
              <p className="text-3xl font-bold text-orange-600">8</p>
              <p className="text-sm text-gray-600 mt-1">Pending</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-blue-600">5</p>
              <p className="text-sm text-gray-600 mt-1">In Progress</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-green-600">42</p>
              <p className="text-sm text-gray-600 mt-1">Completed</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">12</p>
              <p className="text-sm text-gray-600 mt-1">Staff</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {tasks.map((task) => (
            <Card key={task.id} variant="elevated">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      className="mt-1 w-6 h-6 rounded border-gray-300"
                      checked={task.status === 'completed'}
                      readOnly
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">{task.title}</h3>
                      <p className="text-base text-gray-600 mt-1">Project: {task.project}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge variant={getStatusBadge(task.status)}>{task.status.replace('_', ' ')}</Badge>
                        <Badge variant={getPriorityBadge(task.priority)}>{task.priority}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-base text-gray-700">
                    <User size={18} />
                    <span>{task.assignedTo}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-4">
                    <Button variant="outline" size="sm" fullWidth>
                      Reassign
                    </Button>
                    <Button variant="primary" size="sm" fullWidth>
                      <CheckCircle size={18} className="mr-2" />
                      Mark Complete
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
