import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          // Variant styles
          {
            'bg-gradient-to-r from-[rgb(var(--color-purple))] to-[rgb(var(--color-blue))] text-white shadow-lg hover:scale-105 hover:shadow-xl focus:ring-[rgb(var(--color-purple))] active:scale-95':
              variant === 'primary',
            'border-2 border-slate-300 bg-transparent text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300 focus:ring-indigo-500':
              variant === 'secondary',
            'bg-transparent text-[rgb(var(--color-slate))] hover:bg-[rgb(var(--color-light))] focus:ring-[rgb(var(--color-slate))]':
              variant === 'ghost',
          },
          // Size styles
          {
            'px-4 py-2 text-sm': size === 'sm',
            'px-6 py-3 text-base': size === 'md',
            'px-8 py-4 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
