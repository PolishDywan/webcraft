import React from 'react'
import { cn } from '@/utils/cn'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

/**
 * Material 3 Input Component (Outlined variant)
 * Features animated floating label on focus/filled state
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`

    return (
      <div className="relative w-full">
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'peer w-full px-4 pt-6 pb-2 rounded-md',
            'bg-surface border border-outline',
            'body-large text-on-surface',
            'transition-all duration-200',
            'placeholder:opacity-0',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-error focus:ring-error focus:border-error',
            className
          )}
          placeholder={label}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            'absolute left-4 top-4',
            'body-large text-on-surface-variant',
            'transition-all duration-200',
            'pointer-events-none',
            'peer-placeholder-shown:top-4 peer-placeholder-shown:body-large',
            'peer-focus:top-1.5 peer-focus:label-small peer-focus:text-primary',
            'peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:label-small',
            error && 'peer-focus:text-error'
          )}
        >
          {label}
        </label>
        {error && (
          <p className="mt-1 ml-4 label-small text-error">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
