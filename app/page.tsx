'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { QuickActionGrid } from '@/components/layout/QuickActionGrid'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import {
  Users,
  FileText,
  FolderKanban,
  Package,
  Ruler,
  BookOpen,
  FileSignature,
  Wrench,
  Calendar,
  MapPin,
  Headphones,
  CreditCard,
  Building2,
  Megaphone,
  Calculator,
  ImageIcon,
  LayoutDashboard,
  Phone,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  UserCheck,
  Box,
  Route,
  Sparkles,
  ThreeD Model,
  ScanLine,
  BarChart3,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function DashboardPage() {
  const quickActions = [
    { icon: Users, label: 'Leads', href: '/leads', color: 'bg-blue-500', badge: 12 },
    { icon: FileText, label: 'Quotations', href: '/quotation', color: 'bg-purple-500', badge: 5 },
    { icon: FolderKanban, label: 'Projects', href: '/projects', color: 'bg-green-500', badge: 8 },
    { icon: Package, label: 'Inventory', href: '/inventory', color: 'bg-orange-500', badge: 3 },
    { icon: Ruler, label: 'Measurements', href: '/measurements', color: 'bg-cyan-500' },
    { icon: BookOpen, label: 'Catalog', href: '/catalog', color: 'bg-indigo-500' },
    { icon: FileSignature, label: 'Agreements', href: '/agreements', color: 'bg-pink-500' },
    { icon: DollarSign, label: 'Invoices', href: '/invoices', color: 'bg-yellow-500', badge: 7 },
    { icon: Wrench, label: 'Staff', href: '/staff', color: 'bg-red-500' },
    { icon: Calendar, label: 'Appointments', href: '/appointments', color: 'bg-teal-500', badge: 4 },
    { icon: MapPin, label: 'Routes', href: '/routes', color: 'bg-emerald-500' },
    { icon: Headphones, label: 'Service', href: '/service', color: 'bg-violet-500', badge: 6 },
    { icon: CreditCard, label: 'Payments', href: '/payments', color: 'bg-blue-600', badge: 9 },
    { icon: Building2, label: 'Vendors', href: '/vendors', color: 'bg-gray-600' },
    { icon: Megaphone, label: 'Social', href: '/social', color: 'bg-rose-500' },
    { icon: Calculator, label: 'Estimator', href: '/estimate', color: 'bg-lime-500' },
    { icon: ImageIcon, label: 'Before/After', href: '/beforeafter', color: 'bg-amber-500' },
    { icon: LayoutDashboard, label: 'Floor Plan', href: '/floorplan', color: 'bg-sky-500' },
    { icon: UserCheck, label: 'Onboarding', href: '/onboarding', color: 'bg-fuchsia-500' },
    { icon: TrendingUp, label: 'Pricing', href: '/pricing', color: 'bg-orange-600' },
    { icon: Box, label: 'Showroom', href: '/showroom', color: 'bg-purple-600' },
    { icon: UserCheck, label: 'Attendance', href: '/attendance', color: 'bg-green-600' },
    { icon: Sparkles, label: '3D Viewer', href: '/3d', color: 'bg-indigo-600' },
    { icon: ScanLine, label: 'AR Measure', href: '/ar', color: 'bg-red-500' },
    { icon: BarChart3, label: 'Analytics', href: '/analytics', color: 'bg-blue-700' },
    { icon: ShoppingCart, label: 'Purchase Orders', href: '/purchase-orders', color: 'bg-cyan-600' },
    { icon: Route, label: 'Daily Routes', href: '/daily-routes', color: 'bg-teal-600' },
  ]

  const todayAppointments = [
    { id: 1, client: 'Rajesh Kumar', time: '10:00 AM', type: 'Site Visit', location: 'Indiranagar' },
    { id: 2, client: 'Priya Sharma', time: '2:30 PM', type: 'Consultation', location: 'Koramangala' },
    { id: 3, client: 'Amit Patel', time: '4:00 PM', type: 'Measurement', location: 'Whitefield' },
  ]

  const pendingTasks = [
    { id: 1, title: 'Complete kitchen installation at Rajesh\'s home', priority: 'high' },
    { id: 2, title: 'Send quotation to Priya Sharma', priority: 'medium' },
    { id: 3, title: 'Order laminate from vendor', priority: 'high' },
  ]

  const stats = [
    { label: 'Active Leads', value: '12', change: '+3', color: 'text-blue-600' },
    { label: 'Ongoing Projects', value: '8', change: '+2', color: 'text-green-600' },
    { label: 'Pending Payments', value: '₹2.4L', change: '-₹50K', color: 'text-orange-600' },
    { label: 'Open Tickets', value: '6', change: '+1', color: 'text-red-600' },
  ]

  return (
    <MainLayout title="IVR Interiors">
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} variant="elevated">
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                <div className="flex items-end justify-between mt-2">
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  <span className="text-sm font-semibold text-gray-500">{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <QuickActionGrid actions={quickActions} />
        </div>

        {/* WhatsApp Quick Actions */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="text-green-600" size={24} />
              WhatsApp Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <Button variant="outline" size="md" fullWidth>
                Send Follow-up
              </Button>
              <Button variant="outline" size="md" fullWidth>
                Send Quotation
              </Button>
              <Button variant="outline" size="md" fullWidth>
                Payment Reminder
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Today's Appointments */}
        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Today's Appointments</CardTitle>
              <Link href="/appointments">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-base">{apt.client}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {apt.type} • {apt.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge variant="primary">{apt.time}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Pending Tasks</CardTitle>
              <Link href="/staff">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <input
                    type="checkbox"
                    className="mt-1 w-5 h-5 rounded border-gray-300"
                  />
                  <div className="flex-1">
                    <p className="text-base font-medium">{task.title}</p>
                  </div>
                  <Badge variant={task.priority === 'high' ? 'danger' : 'warning'}>
                    {task.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
