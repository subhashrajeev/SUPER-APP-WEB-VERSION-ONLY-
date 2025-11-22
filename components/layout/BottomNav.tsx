'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Users, ClipboardList, Package, Settings } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { motion } from 'framer-motion'

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Users, label: 'Leads', href: '/leads' },
  { icon: ClipboardList, label: 'Projects', href: '/projects' },
  { icon: Package, label: 'Inventory', href: '/inventory' },
  { icon: Settings, label: 'More', href: '/settings' },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-gray-900 border-t-2 border-gray-200 dark:border-gray-800 safe-area-inset-bottom">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center py-3 px-4 min-w-[64px] relative transition-colors',
                isActive
                  ? 'text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary-50 dark:bg-primary-900/20 rounded-lg"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon size={24} className="relative z-10" />
              <span className="text-xs font-semibold mt-1 relative z-10">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
