'use client'

import { HEALTH_CONFIG } from '@/lib/portal'
import type { ProjectHealth } from '@/types/portal'
import { cn } from '@/lib/utils'

interface HealthBadgeProps {
  health: ProjectHealth
  showEmoji?: boolean
  size?: 'sm' | 'md'
}

export function HealthBadge({ health, showEmoji = true, size = 'sm' }: HealthBadgeProps) {
  const cfg = HEALTH_CONFIG[health]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold border',
        cfg.bg, cfg.text, cfg.border,
        size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'
      )}
    >
      {showEmoji
        ? <span>{cfg.emoji}</span>
        : <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', cfg.dot)} />
      }
      {cfg.label}
    </span>
  )
}
