'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Plus, Calendar, MapPin, User, TrendingUp } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils/format'

export default function ProjectsPage() {
  const projects = [
    {
      id: '1',
      projectNumber: 'PRJ-2401-001',
      title: 'Full Home Interior - Rajesh Kumar',
      client: 'Rajesh Kumar',
      status: 'in_progress',
      startDate: '2024-01-15',
      estimatedEndDate: '2024-03-15',
      totalValue: 500000,
      progress: 45,
      siteAddress: 'Indiranagar, Bangalore',
    },
    {
      id: '2',
      projectNumber: 'PRJ-2401-002',
      title: 'Modular Kitchen - Priya Sharma',
      client: 'Priya Sharma',
      status: 'material_ordered',
      startDate: '2024-01-20',
      estimatedEndDate: '2024-02-28',
      totalValue: 250000,
      progress: 20,
      siteAddress: 'Koramangala, Bangalore',
    },
  ]

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      planning: 'info',
      material_ordered: 'warning',
      in_progress: 'primary',
      on_hold: 'danger',
      completed: 'success',
      cancelled: 'default',
    }
    return variants[status] || 'default'
  }

  return (
    <MainLayout
      title="Projects"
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
              <p className="text-3xl font-bold text-blue-600">8</p>
              <p className="text-sm text-gray-600 mt-1">Active</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-green-600">15</p>
              <p className="text-sm text-gray-600 mt-1">Completed</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-orange-600">2</p>
              <p className="text-sm text-gray-600 mt-1">On Hold</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">₹45L</p>
              <p className="text-sm text-gray-600 mt-1">Total Value</p>
            </CardContent>
          </Card>
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {projects.map((project) => (
            <Card key={project.id} variant="elevated">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{project.projectNumber}</p>
                      <h3 className="text-xl font-bold mt-1">{project.title}</h3>
                      <Badge variant={getStatusBadge(project.status)} className="mt-2">
                        {project.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <p className="text-xl font-bold text-green-600">
                      {formatCurrency(project.totalValue)}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Progress</span>
                      <span className="text-sm font-bold text-primary-600">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-primary-600 h-3 rounded-full transition-all"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-base">
                    <div className="flex items-center gap-2 text-gray-700">
                      <User size={18} />
                      <span>{project.client}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin size={18} />
                      <span>{project.siteAddress}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar size={18} />
                      <span>
                        {formatDate(project.startDate)} - {formatDate(project.estimatedEndDate)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-3 gap-2 pt-4">
                    <Button variant="outline" size="sm" fullWidth>
                      Add Log
                    </Button>
                    <Button variant="outline" size="sm" fullWidth>
                      Timeline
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
