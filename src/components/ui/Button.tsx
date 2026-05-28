import { cn } from '@/utils/cn'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed',
          size === 'sm' && 'px-3 py-1.5 text-sm',
          size === 'md' && 'px-4 py-2 text-sm',
          variant === 'primary' && 'bg-green-600 text-white hover:bg-green-700',
          variant === 'secondary' && 'bg-slate-100 text-slate-700 hover:bg-slate-200',
          variant === 'ghost' && 'text-slate-500 hover:bg-slate-100 hover:text-slate-700',
          variant === 'danger' && 'bg-red-50 text-red-600 hover:bg-red-100',
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'
