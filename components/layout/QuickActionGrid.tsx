'use client'

import Link from 'next/link'
import { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils/cn'
import { motion } from 'framer-motion'

interface QuickAction {
  icon: LucideIcon
  label: string
  href: string
  color: string
  badge?: number
}

interface QuickActionGridProps {
  actions: QuickAction[]
}

export function QuickActionGrid({ actions }: QuickActionGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {actions.map((action, index) => {
        const Icon = action.icon
        return (
          <motion.div
            key={action.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link href={action.href}>
              <Card className="hover:shadow-lg transition-all cursor-pointer active:scale-95 p-6 relative">
                {action.badge !== undefined && action.badge > 0 && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold rounded-full min-w-[24px] h-6 flex items-center justify-center px-2">
                    {action.badge > 99 ? '99+' : action.badge}
                  </div>
                )}
                <div
                  className={cn(
                    'w-14 h-14 rounded-xl flex items-center justify-center mb-3',
                    action.color
                  )}
                >
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                  {action.label}
                </h3>
              </Card>
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}
