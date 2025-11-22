'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Plus, Search, AlertTriangle, Package } from 'lucide-react'
import { formatCurrency } from '@/lib/utils/format'

export default function InventoryPage() {
  const items = [
    {
      id: '1',
      name: 'Premium Laminate - Walnut',
      category: 'laminate',
      sku: 'LAM-WAL-001',
      currentStock: 45,
      unit: 'sheets',
      reorderLevel: 50,
      costPrice: 1200,
      sellingPrice: 1500,
    },
    {
      id: '2',
      name: 'Marine Plywood 18mm',
      category: 'plywood',
      sku: 'PLY-MAR-18',
      currentStock: 15,
      unit: 'sheets',
      reorderLevel: 20,
      costPrice: 2500,
      sellingPrice: 3000,
    },
    {
      id: '3',
      name: 'Soft Close Hinges',
      category: 'hardware',
      sku: 'HW-SCH-001',
      currentStock: 250,
      unit: 'pieces',
      reorderLevel: 100,
      costPrice: 85,
      sellingPrice: 120,
    },
  ]

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      laminate: 'bg-blue-100 text-blue-800',
      plywood: 'bg-green-100 text-green-800',
      hardware: 'bg-purple-100 text-purple-800',
      tools: 'bg-orange-100 text-orange-800',
      accessories: 'bg-pink-100 text-pink-800',
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  const isLowStock = (current: number, reorder: number) => current <= reorder

  return (
    <MainLayout
      title="Inventory"
      headerActions={
        <Button variant="primary" size="icon">
          <Plus size={24} />
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Search */}
        <Card variant="elevated">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Search inventory..."
                className="pl-12"
              />
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-blue-600">245</p>
              <p className="text-sm text-gray-600 mt-1">Total Items</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-red-600">12</p>
              <p className="text-sm text-gray-600 mt-1">Low Stock</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-green-600">₹18.5L</p>
              <p className="text-sm text-gray-600 mt-1">Total Value</p>
            </CardContent>
          </Card>
          <Card variant="bordered">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">5</p>
              <p className="text-sm text-gray-600 mt-1">Categories</p>
            </CardContent>
          </Card>
        </div>

        {/* Items List */}
        <div className="space-y-4">
          {items.map((item) => (
            <Card
              key={item.id}
              variant="elevated"
              className={isLowStock(item.currentStock, item.reorderLevel) ? 'border-2 border-red-300' : ''}
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold">{item.name}</h3>
                        {isLowStock(item.currentStock, item.reorderLevel) && (
                          <AlertTriangle size={20} className="text-red-500" />
                        )}
                      </div>
                      <p className="text-sm text-gray-500">SKU: {item.sku}</p>
                      <Badge className={`mt-2 ${getCategoryColor(item.category)}`}>
                        {item.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Stock</p>
                      <p className="text-xl font-bold text-blue-600">
                        {item.currentStock} {item.unit}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Reorder Level</p>
                      <p className="text-xl font-bold">{item.reorderLevel}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Cost Price</p>
                      <p className="text-xl font-bold">{formatCurrency(item.costPrice)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Selling Price</p>
                      <p className="text-xl font-bold text-green-600">
                        {formatCurrency(item.sellingPrice)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-4">
                    <Button variant="outline" size="sm" fullWidth>
                      Stock In
                    </Button>
                    <Button variant="outline" size="sm" fullWidth>
                      Stock Out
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
