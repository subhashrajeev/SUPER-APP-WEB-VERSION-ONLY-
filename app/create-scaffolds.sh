#!/bin/bash

# Create remaining scaffold pages for IVR Interiors Super App

# Helper function to create a basic module page
create_module_page() {
  local path=$1
  local title=$2
  local icon=$3
  
  mkdir -p $(dirname "$path")
  
  cat > "$path" << EOPAGE
'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'

export default function ${title//[- ]/_}Page() {
  return (
    <MainLayout
      title="$title"
      headerActions={
        <Button variant="primary" size="icon">
          <Plus size={24} />
        </Button>
      }
    >
      <div className="space-y-6">
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>$title Module</CardTitle>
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
EOPAGE
}

# Create all remaining module pages
create_module_page "app/measurements/page.tsx" "Measurements" "Ruler"
create_module_page "app/catalog/page.tsx" "Materials Catalog" "BookOpen"
create_module_page "app/agreements/page.tsx" "Agreements" "FileSignature"
create_module_page "app/invoices/page.tsx" "Invoices" "FileText"
create_module_page "app/payments/page.tsx" "Payments" "CreditCard"
create_module_page "app/vendors/page.tsx" "Vendors" "Building2"
create_module_page "app/routes/page.tsx" "Route Optimizer" "MapPin"
create_module_page "app/social/page.tsx" "Social Media" "Megaphone"
create_module_page "app/estimate/page.tsx" "Cost Estimator" "Calculator"
create_module_page "app/beforeafter/page.tsx" "Before/After" "ImageIcon"
create_module_page "app/floorplan/page.tsx" "Floor Plan" "LayoutDashboard"
create_module_page "app/onboarding/page.tsx" "Client Onboarding" "UserCheck"
create_module_page "app/pricing/page.tsx" "Price Tracker" "TrendingUp"
create_module_page "app/showroom/page.tsx" "Virtual Showroom" "Box"
create_module_page "app/attendance/page.tsx" "Attendance" "UserCheck"
create_module_page "app/3d/page.tsx" "3D Viewer" "Box"
create_module_page "app/ar/page.tsx" "AR Measurement" "ScanLine"
create_module_page "app/analytics/page.tsx" "Analytics" "BarChart3"
create_module_page "app/purchase-orders/page.tsx" "Purchase Orders" "ShoppingCart"
create_module_page "app/daily-routes/page.tsx" "Daily Routes" "Route"
create_module_page "app/notifications/page.tsx" "Notifications" "Bell"

echo "All scaffold pages created successfully!"
