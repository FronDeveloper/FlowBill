'use client'

import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  className?: string
  color?: string
}

export function ProgressBar({ value, className, color = 'bg-blue-600' }: ProgressBarProps) {
  return (
    <div className={cn('bg-gray-100 rounded-full h-1.5 overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-300', color)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}
