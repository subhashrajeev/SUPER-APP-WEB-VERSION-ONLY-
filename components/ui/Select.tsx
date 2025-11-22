import { forwardRef, SelectHTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helperText?: string
  options: { value: string; label: string }[]
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, options, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {label}
          </label>
        )}
        <select
          className={cn(
            'flex w-full rounded-lg border-2 bg-white px-4 py-3 text-base ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-gray-800 dark:ring-offset-gray-950 dark:focus-visible:ring-primary-600 min-h-[52px]',
            error
              ? 'border-red-500 focus-visible:ring-red-600'
              : 'border-gray-300 dark:border-gray-700',
            className
          )}
          ref={ref}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="mt-2 text-base text-red-600">{error}</p>}
        {helperText && !error && <p className="mt-2 text-base text-gray-500">{helperText}</p>}
      </div>
    )
  }
)

Select.displayName = 'Select'

export { Select }
