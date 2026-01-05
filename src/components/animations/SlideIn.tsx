'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SlideInProps {
  children: React.ReactNode
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
}

export function SlideIn({
  children,
  className,
  direction = 'up',
  delay = 0,
  duration = 0.6,
}: SlideInProps) {
  const directions = {
    up: { opacity: 0, y: 20 },
    down: { opacity: 0, y: -20 },
    left: { opacity: 0, x: 20 },
    right: { opacity: 0, x: -20 },
  }

  return (
    <motion.div
      initial={directions[direction]}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{
        duration,
        delay,
        ease: 'easeOut',
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
