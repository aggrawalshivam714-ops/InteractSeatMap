import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utilities/cn'

interface PageContainerProps {
  children: React.ReactNode
  className?: string
  withStageGlow?: boolean
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  className,
  withStageGlow = true,
}) => {
  return (
    <div className={cn('relative min-h-[calc(100vh-160px)] pb-24', className)}>
      {/* Background theatrical ambiance glow */}
      {withStageGlow && (
        <>
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 stage-glow opacity-80" />
          <div className="pointer-events-none absolute -top-40 right-10 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute top-60 -left-20 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl" />
        </>
      )}

      {/* Main Content Animation Wrapper */}
      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8"
      >
        {children}
      </motion.main>
    </div>
  )
}
