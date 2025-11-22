'use client'

import { Bell, Menu } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

interface HeaderProps {
  title?: string
  showBack?: boolean
  actions?: React.ReactNode
}

export function Header({ title = 'IVR Interiors', showBack, actions }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b-2 border-gray-200 dark:border-gray-800 safe-area-inset-top">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          {showBack && (
            <Button variant="ghost" size="icon" onClick={() => window.history.back()}>
              ←
            </Button>
          )}
          <h1 className="text-xl md:text-2xl font-bold truncate">{title}</h1>
        </div>

        <div className="flex items-center gap-2">
          {actions}
          <Link href="/notifications">
            <Button variant="ghost" size="icon" className="relative">
              <Bell size={24} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
