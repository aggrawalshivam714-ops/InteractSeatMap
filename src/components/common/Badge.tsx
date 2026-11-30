import React from 'react'
import { cn } from '@/utilities/cn'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'gold' | 'purple' | 'emerald' | 'blue' | 'slate' | 'rose'
  size?: 'sm' | 'md'
  dot?: boolean
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'gold',
  size = 'md',
  dot = false,
  children,
  ...props
}) => {
  const variantStyles = {
    gold: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    purple: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    blue: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    slate: 'bg-neutral-800 text-neutral-400 border-neutral-700',
    rose: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  }

  const dotColors = {
    gold: 'bg-amber-400',
    purple: 'bg-purple-400',
    emerald: 'bg-emerald-400',
    blue: 'bg-sky-400',
    slate: 'bg-neutral-400',
    rose: 'bg-rose-400',
  }

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 gap-1 font-medium',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border tracking-wide uppercase',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant])} />}
      {children}
    </span>
  )
}
