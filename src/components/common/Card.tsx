import React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/utilities/cn'

export interface CardProps extends HTMLMotionProps<'div'> {
  glow?: 'none' | 'gold' | 'purple' | 'subtle'
  interactive?: boolean
  children?: React.ReactNode
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, glow = 'none', interactive = false, children, ...props }, ref) => {
    const glowStyles = {
      none: 'border-neutral-800/80 bg-neutral-900/60 shadow-xl',
      subtle: 'border-neutral-800 bg-neutral-900/80 shadow-2xl backdrop-blur-md',
      gold: 'border-amber-500/20 bg-neutral-900/80 shadow-amber-950/20 shadow-2xl backdrop-blur-md',
      purple: 'border-purple-500/20 bg-neutral-900/80 shadow-purple-950/20 shadow-2xl backdrop-blur-md',
    }

    return (
      <motion.div
        ref={ref}
        whileHover={interactive ? { y: -3, transition: { duration: 0.2 } } : undefined}
        className={cn(
          'rounded-2xl border p-5 backdrop-blur-md transition-all',
          interactive && 'cursor-pointer hover:border-amber-500/40 hover:shadow-amber-500/10',
          glowStyles[glow],
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

Card.displayName = 'Card'
