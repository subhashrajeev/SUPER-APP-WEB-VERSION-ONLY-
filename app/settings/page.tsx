'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  User,
  Bell,
  Shield,
  Palette,
  Database,
  HelpCircle,
  LogOut,
  ChevronRight,
} from 'lucide-react'
import Link from 'next/link'

export default function SettingsPage() {
  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile Settings', href: '/settings/profile' },
        { icon: Bell, label: 'Notifications', href: '/settings/notifications' },
        { icon: Shield, label: 'Privacy & Security', href: '/settings/privacy' },
      ],
    },
    {
      title: 'App Settings',
      items: [
        { icon: Palette, label: 'Appearance', href: '/settings/appearance' },
        { icon: Database, label: 'Data & Storage', href: '/settings/data' },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & FAQ', href: '/settings/help' },
      ],
    },
  ]

  return (
    <MainLayout title="Settings" showBottomNav={false}>
      <div className="space-y-6">
        {/* User Profile */}
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                JD
              </div>
              <div>
                <h2 className="text-2xl font-bold">John Doe</h2>
                <p className="text-base text-gray-600">john@ivrinteriors.com</p>
                <p className="text-base text-gray-600 mt-1">Admin</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Sections */}
        {settingsSections.map((section) => (
          <div key={section.title}>
            <h3 className="text-lg font-bold text-gray-600 mb-3 px-2">{section.title}</h3>
            <Card variant="elevated">
              <CardContent className="p-0">
                {section.items.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <Link key={item.href} href={item.href}>
                      <div
                        className={`flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                          index !== section.items.length - 1 ? 'border-b border-gray-200 dark:border-gray-700' : ''
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <Icon size={24} className="text-gray-600" />
                          <span className="text-lg font-medium">{item.label}</span>
                        </div>
                        <ChevronRight size={24} className="text-gray-400" />
                      </div>
                    </Link>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        ))}

        {/* Logout */}
        <Button variant="danger" size="lg" fullWidth className="mt-6">
          <LogOut size={24} className="mr-2" />
          Logout
        </Button>

        {/* Version */}
        <p className="text-center text-sm text-gray-500 pb-8">
          Version 1.0.0
        </p>
      </div>
    </MainLayout>
  )
}
