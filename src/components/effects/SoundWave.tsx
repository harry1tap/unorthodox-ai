'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SoundWaveProps {
  className?: string
  bars?: number
  color?: string
}

export function SoundWave({ className, bars = 40, color = '#6366f1' }: SoundWaveProps) {
  const barArray = Array.from({ length: bars }, (_, i) => i)

  return (
    <div className={cn('flex items-center justify-center gap-1 h-24', className)}>
      {barArray.map((i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full"
          style={{
            background: `linear-gradient(to top, ${color}, ${color}80)`,
          }}
          animate={{
            height: [
              '20%',
              `${Math.random() * 60 + 40}%`,
              `${Math.random() * 40 + 20}%`,
              `${Math.random() * 80 + 20}%`,
              '20%',
            ],
            opacity: [0.5, 1, 0.7, 1, 0.5],
          }}
          transition={{
            duration: 1.5 + Math.random() * 1,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.02,
          }}
        />
      ))}
    </div>
  )
}

export function SoundWaveLines({ className }: { className?: string }) {
  return (
    <svg
      className={cn('w-full h-24', className)}
      viewBox="0 0 800 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Wave 1 */}
      <motion.path
        d="M0,50 Q100,20 200,50 T400,50 T600,50 T800,50"
        fill="none"
        stroke="url(#gradient1)"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: 1,
          opacity: [0.3, 0.8, 0.3],
          d: [
            'M0,50 Q100,20 200,50 T400,50 T600,50 T800,50',
            'M0,50 Q100,70 200,50 T400,50 T600,50 T800,50',
            'M0,50 Q100,20 200,50 T400,50 T600,50 T800,50',
          ],
        }}
        transition={{
          pathLength: { duration: 2, ease: 'easeInOut' },
          opacity: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
          d: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* Wave 2 */}
      <motion.path
        d="M0,50 Q100,30 200,50 T400,50 T600,50 T800,50"
        fill="none"
        stroke="url(#gradient2)"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: 1,
          opacity: [0.2, 0.6, 0.2],
          d: [
            'M0,50 Q100,30 200,50 T400,50 T600,50 T800,50',
            'M0,50 Q100,60 200,50 T400,50 T600,50 T800,50',
            'M0,50 Q100,30 200,50 T400,50 T600,50 T800,50',
          ],
        }}
        transition={{
          pathLength: { duration: 2, delay: 0.2, ease: 'easeInOut' },
          opacity: { duration: 3, delay: 0.5, repeat: Infinity, ease: 'easeInOut' },
          d: { duration: 5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* Wave 3 */}
      <motion.path
        d="M0,50 Q100,40 200,50 T400,50 T600,50 T800,50"
        fill="none"
        stroke="url(#gradient3)"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: 1,
          opacity: [0.1, 0.4, 0.1],
          d: [
            'M0,50 Q100,40 200,50 T400,50 T600,50 T800,50',
            'M0,50 Q100,55 200,50 T400,50 T600,50 T800,50',
            'M0,50 Q100,40 200,50 T400,50 T600,50 T800,50',
          ],
        }}
        transition={{
          pathLength: { duration: 2, delay: 0.4, ease: 'easeInOut' },
          opacity: { duration: 3, delay: 1, repeat: Infinity, ease: 'easeInOut' },
          d: { duration: 6, delay: 1, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
          <stop offset="50%" stopColor="#6366f1" stopOpacity="1" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
          <stop offset="50%" stopColor="#8b5cf6" stopOpacity="1" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
          <stop offset="50%" stopColor="#8b5cf6" stopOpacity="1" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}
