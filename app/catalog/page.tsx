'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'

export default function Materials_CatalogPage() {
  return (
    <MainLayout
      title="Materials Catalog"
      headerActions={
        <Button variant="primary" size="icon">
          <Plus size={24} />
        </Button>
      }
    >
      <div className="space-y-6">
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Materials Catalog Module</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-gray-600">
              This module is under construction. Coming soon!
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <Button variant="primary" size="lg" fullWidth>
                Create New
              </Button>
              <Button variant="outline" size="lg" fullWidth>
                View All
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
