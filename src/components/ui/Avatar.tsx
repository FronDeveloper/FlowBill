'use client'

import { cn, getAvatarColor } from '@/lib/utils'
import type { Profile } from '@/types'

interface AvatarProps {
  user?: Partial<Profile> | null
  size?: number
  className?: string
}

export function Avatar({ user, size = 32, className }: AvatarProps) {
  const colorClass = getAvatarColor(user?.id ?? 'default')
  const initials = user?.initials ?? user?.full_name?.slice(0, 2).toUpperCase() ?? '??'
  const fontSize = Math.round(size * 0.35)

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center text-white font-bold flex-shrink-0',
        colorClass,
        className
      )}
      style={{ width: size, height: size, fontSize }}
    >
      {initials}
    </div>
  )
}
