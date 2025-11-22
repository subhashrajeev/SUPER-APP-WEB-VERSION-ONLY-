'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Plus, FileText, Send, Download } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils/format'

export default function QuotationPage() {
  const quotations = [
    {
      id: '1',
      quotationNumber: 'QT-2401-001',
      client: 'Rajesh Kumar',
      total: 500000,
      validUntil: '2024-02-15',
      status: 'sent',
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      quotationNumber: 'QT-2401-002',
      client: 'Priya Sharma',
      total: 250000,
      validUntil: '2024-02-10',
      status: 'approved',
      createdAt: '2024-01-12',
    },
  ]

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      draft: 'default',
      sent: 'primary',
      approved: 'success',
      rejected: 'danger',
      expired: 'default',
    }
    return variants[status] || 'default'
  }

  return (
    <MainLayout
      title="Quotations"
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
              <p className="text-3xl font-bold text-blue-600">5</p>
              <p className="text-sm text-gray-600 mt-1">Sent</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-green-600">8</p>
              <p className="text-sm text-gray-600 mt-1">Approved</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-orange-600">₹18.5L</p>
              <p className="text-sm text-gray-600 mt-1">Total Value</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">75%</p>
              <p className="text-sm text-gray-600 mt-1">Conversion</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {quotations.map((quot) => (
            <Card key={quot.id} variant="elevated">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{quot.quotationNumber}</p>
                      <h3 className="text-xl font-bold mt-1">{quot.client}</h3>
                      <Badge variant={getStatusBadge(quot.status)} className="mt-2">
                        {quot.status}
                      </Badge>
                    </div>
                    <p className="text-xl font-bold text-green-600">
                      {formatCurrency(quot.total)}
                    </p>
                  </div>

                  <div className="text-base text-gray-600">
                    <p>Created: {formatDate(quot.createdAt)}</p>
                    <p>Valid Until: {formatDate(quot.validUntil)}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-4">
                    <Button variant="outline" size="sm" fullWidth>
                      <Send size={18} className="mr-2" />
                      Send
                    </Button>
                    <Button variant="outline" size="sm" fullWidth>
                      <Download size={18} className="mr-2" />
                      PDF
                    </Button>
                    <Button variant="primary" size="sm" fullWidth>
                      Edit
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
