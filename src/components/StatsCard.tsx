'use client'

import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  delay?: number
  size?: 'default' | 'large'
}

export function StatsCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend, 
  trendValue,
  delay = 0,
  size = 'default'
}: StatsCardProps) {
  return (
    <div 
      className={cn(
        'bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6 hover:shadow-[12px_12px_0_0_#000] hover:-translate-y-1 transition-all duration-200',
        size === 'large' && 'row-span-2'
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-[#FFFEF0] border-2 border-black">
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className={cn(
            'text-xs font-bold px-2 py-1 border-2 border-black',
            trend === 'up' && 'bg-green-200 text-green-800',
            trend === 'down' && 'bg-red-200 text-red-800',
            trend === 'neutral' && 'bg-gray-200 text-gray-800'
          )}>
            {trendValue}
          </span>
        )}
      </div>
      
      <h3 className="text-sm font-bold uppercase tracking-wide text-gray-600 mb-1">{title}</h3>
      <p className="text-3xl font-black mb-2">{value}</p>
      {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
    </div>
  )
}