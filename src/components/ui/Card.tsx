import React from 'react'
import { cn } from '@/utils/cn'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'filled' | 'outlined'
  children: React.ReactNode
}

/**
 * Material 3 Card Component
 * Implements M3 card specifications with three surface variants
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'elevated', className, children, ...props }, ref) => {
    const baseStyles = cn(
      'rounded-xl p-6',
      'transition-all duration-200',
    )

    const variantStyles = {
      elevated: cn(
        'bg-surface shadow-elevation-2',
        'hover:shadow-elevation-3',
      ),
      filled: cn(
        'bg-surface-variant',
        'hover:shadow-elevation-1',
      ),
      outlined: cn(
        'bg-surface border border-outline',
        'hover:shadow-elevation-1 hover:border-outline-variant',
      ),
    }

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'
