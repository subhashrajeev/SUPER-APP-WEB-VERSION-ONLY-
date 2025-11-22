'use client'

import { ReactNode } from 'react'
import { Header } from './Header'
import { BottomNav } from './BottomNav'

interface MainLayoutProps {
  children: ReactNode
  title?: string
  showBack?: boolean
  showBottomNav?: boolean
  headerActions?: ReactNode
}

export function MainLayout({
  children,
  title,
  showBack,
  showBottomNav = true,
  headerActions,
}: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header title={title} showBack={showBack} actions={headerActions} />
      <main className={cn('pb-20', showBottomNav && 'pb-24')}>
        <div className="max-w-7xl mx-auto px-4 py-6">{children}</div>
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
