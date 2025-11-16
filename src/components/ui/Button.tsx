import React from 'react'
import { cn } from '@/utils/cn'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'outlined' | 'text'
  children: React.ReactNode
}

/**
 * Material 3 Button Component
 * Implements M3 button specifications with three variants
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'filled', className, children, ...props }, ref) => {
    const baseStyles = cn(
      // Base styles
      'label-large inline-flex items-center justify-center gap-2',
      'px-6 py-2.5 rounded-full',
      'transition-all duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    )

    const variantStyles = {
      filled: cn(
        'bg-primary text-on-primary',
        'hover:shadow-elevation-2 hover:bg-primary/90',
        'active:shadow-elevation-1',
      ),
      outlined: cn(
        'bg-transparent text-primary border-2 border-outline',
        'hover:bg-primary/5 hover:border-primary',
        'active:bg-primary/10',
      ),
      text: cn(
        'bg-transparent text-primary',
        'hover:bg-primary/5',
        'active:bg-primary/10',
      ),
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
