'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

interface ParallaxLayerProps {
  children: React.ReactNode
  className?: string
  speed?: number // Multiplier for parallax effect (0.3 = slower, 1.2 = faster)
  offset?: number // Vertical offset in pixels
}

export function ParallaxLayer({
  children,
  className,
  speed = 0.5,
  offset = 0,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [offset, offset + (speed - 1) * 300])

  return (
    <motion.div ref={ref} style={{ y }} className={cn(className)}>
      {children}
    </motion.div>
  )
}
