'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Plus, Phone, Mail, MapPin, Calendar, DollarSign, MessageCircle } from 'lucide-react'
import { formatCurrency, formatRelativeTime } from '@/lib/utils/format'

export default function LeadsPage() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState<string>('all')

  const statusOptions = [
    { value: 'all', label: 'All Leads' },
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'visit_scheduled', label: 'Visit Scheduled' },
    { value: 'visited', label: 'Visited' },
    { value: 'quotation_sent', label: 'Quotation Sent' },
    { value: 'negotiation', label: 'Negotiation' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'lost', label: 'Lost' },
  ]

  const leads = [
    {
      id: '1',
      client: { name: 'Rajesh Kumar', phone: '+91 98765 43210', email: 'rajesh@example.com' },
      source: 'Website',
      status: 'new',
      priority: 'high',
      projectType: 'Full Home',
      estimatedValue: 500000,
      createdAt: '2024-01-15T10:00:00Z',
      followUpDate: '2024-01-20',
    },
    {
      id: '2',
      client: { name: 'Priya Sharma', phone: '+91 98765 43211', email: 'priya@example.com' },
      source: 'Referral',
      status: 'contacted',
      priority: 'medium',
      projectType: 'Kitchen',
      estimatedValue: 250000,
      createdAt: '2024-01-14T14:30:00Z',
      followUpDate: '2024-01-18',
    },
    {
      id: '3',
      client: { name: 'Amit Patel', phone: '+91 98765 43212', email: 'amit@example.com' },
      source: 'Social Media',
      status: 'quotation_sent',
      priority: 'high',
      projectType: 'Wardrobe',
      estimatedValue: 180000,
      createdAt: '2024-01-12T09:15:00Z',
      followUpDate: '2024-01-19',
    },
  ]

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      new: 'info',
      contacted: 'primary',
      visit_scheduled: 'warning',
      visited: 'secondary',
      quotation_sent: 'warning',
      negotiation: 'warning',
      confirmed: 'success',
      lost: 'danger',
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

  const filteredLeads = selectedStatus === 'all'
    ? leads
    : leads.filter(lead => lead.status === selectedStatus)

  return (
    <MainLayout
      title="Lead Management"
      headerActions={
        <Button variant="primary" size="icon" onClick={() => setShowAddModal(true)}>
          <Plus size={24} />
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Filter Bar */}
        <Card variant="elevated">
          <CardContent className="p-4">
            <Select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              options={statusOptions}
              label="Filter by Status"
            />
          </CardContent>
        </Card>

        {/* Pipeline Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-blue-600">12</p>
              <p className="text-sm text-gray-600 mt-1">New Leads</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-green-600">5</p>
              <p className="text-sm text-gray-600 mt-1">In Negotiation</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">8</p>
              <p className="text-sm text-gray-600 mt-1">Confirmed</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-orange-600">₹18.5L</p>
              <p className="text-sm text-gray-600 mt-1">Pipeline Value</p>
            </CardContent>
          </Card>
        </div>

        {/* Leads List */}
        <div className="space-y-4">
          {filteredLeads.map((lead) => (
            <Card key={lead.id} variant="elevated" className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{lead.client.name}</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge variant={getStatusBadge(lead.status)}>
                          {lead.status.replace('_', ' ')}
                        </Badge>
                        <Badge variant={getPriorityBadge(lead.priority)}>
                          {lead.priority}
                        </Badge>
                        <Badge variant="default">{lead.projectType}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">
                        {formatCurrency(lead.estimatedValue)}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">Est. Value</p>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2 text-base">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Phone size={18} />
                      <span>{lead.client.phone}</span>
                    </div>
                    {lead.client.email && (
                      <div className="flex items-center gap-2 text-gray-700">
                        <Mail size={18} />
                        <span>{lead.client.email}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar size={18} />
                      <span>Follow-up: {lead.followUpDate}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-4">
                    <Button variant="outline" size="sm" fullWidth>
                      <Phone size={18} className="mr-2" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm" fullWidth>
                      <MessageCircle size={18} className="mr-2" />
                      WhatsApp
                    </Button>
                    <Button variant="outline" size="sm" fullWidth>
                      <DollarSign size={18} className="mr-2" />
                      Quote
                    </Button>
                    <Button variant="primary" size="sm" fullWidth>
                      View Details
                    </Button>
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center justify-between text-sm text-gray-500 pt-2 border-t">
                    <span>Source: {lead.source}</span>
                    <span>{formatRelativeTime(lead.createdAt)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Lead Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Lead"
        size="lg"
      >
        <form className="space-y-4">
          <Input label="Client Name" placeholder="Enter client name" required />
          <Input label="Phone Number" type="tel" placeholder="+91 98765 43210" required />
          <Input label="Email" type="email" placeholder="client@example.com" />
          <Select
            label="Project Type"
            options={[
              { value: '', label: 'Select type' },
              { value: 'kitchen', label: 'Kitchen' },
              { value: 'wardrobe', label: 'Wardrobe' },
              { value: 'full_home', label: 'Full Home' },
              { value: 'bedroom', label: 'Bedroom' },
              { value: 'living_room', label: 'Living Room' },
              { value: 'office', label: 'Office' },
              { value: 'other', label: 'Other' },
            ]}
          />
          <Select
            label="Source"
            options={[
              { value: '', label: 'Select source' },
              { value: 'referral', label: 'Referral' },
              { value: 'website', label: 'Website' },
              { value: 'social_media', label: 'Social Media' },
              { value: 'walk_in', label: 'Walk-in' },
              { value: 'advertisement', label: 'Advertisement' },
              { value: 'other', label: 'Other' },
            ]}
          />
          <Input label="Estimated Value" type="number" placeholder="250000" />
          <Textarea label="Notes" placeholder="Additional information..." rows={3} />
          <div className="flex gap-3 pt-4">
            <Button variant="outline" fullWidth onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" fullWidth type="submit">
              Add Lead
            </Button>
          </div>
        </form>
      </Modal>
    </MainLayout>
  )
}
