import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  variant?: 'default' | 'gradient-border'
}

export function Card({
  children,
  className,
  hover = false,
  variant = 'default'
}: CardProps) {
  const baseStyles = 'rounded-2xl p-6 transition-all duration-300'

  const variantStyles = {
    default: 'bg-white border border-slate-200/80 shadow-sm',
    'gradient-border': cn(
      'bg-white relative border-2 border-transparent',
      'bg-gradient-to-br from-indigo-50 to-violet-50'
    )
  }

  const hoverStyles = hover
    ? 'hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(99,102,241,0.15)] hover:border-indigo-500/50'
    : ''

  return (
    <div
      className={cn(
        baseStyles,
        variantStyles[variant],
        hoverStyles,
        className
      )}
    >
      {children}
    </div>
  )
}
