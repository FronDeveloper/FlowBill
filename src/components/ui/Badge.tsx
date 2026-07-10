'use client'

import { cn, STATUS_LABELS, STATUS_STYLES } from '@/lib/utils'

interface BadgeProps {
  status: string
  size?: 'sm' | 'md'
  className?: string
}

export function Badge({ status, size = 'sm', className }: BadgeProps) {
  const style = STATUS_STYLES[status] ?? {
    bg: 'bg-gray-100',
    text: 'text-gray-600',
    dot: 'bg-gray-400',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold',
        style.bg,
        style.text,
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
        className
      )}
    >
      <span className={cn('rounded-full flex-shrink-0', style.dot, size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2')} />
      {STATUS_LABELS[status] ?? status}
    </span>
  )
}
