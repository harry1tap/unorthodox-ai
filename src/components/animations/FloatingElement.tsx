'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FloatingElementProps {
  className?: string
  duration?: number
  delay?: number
}

export function FloatingElement({ className, duration = 6, delay = 0 }: FloatingElementProps) {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      className={cn('absolute rounded-full blur-3xl', className)}
      aria-hidden="true"
    />
  )
}
