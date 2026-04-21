import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  {
    label,
    helperText,
    error,
    leftIcon,
    rightIcon,
    fullWidth = true,
    className = '',
    id,
    ...props
  },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)

  const borderClass = error
    ? 'border-danger focus:ring-danger/30 focus:border-danger'
    : 'border-border focus:ring-brand/20 focus:border-brand'

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label
          htmlFor={inputId}
          className="block mb-1.5 text-sm font-medium text-navy"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3 flex items-center text-silver pointer-events-none">
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          className={[
            'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-silver',
            'transition-all duration-150 outline-none',
            'focus:ring-2',
            borderClass,
            leftIcon ? 'pl-10' : '',
            rightIcon ? 'pr-10' : '',
            'disabled:bg-surface disabled:text-silver disabled:cursor-not-allowed',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />

        {rightIcon && (
          <span className="absolute right-3 flex items-center text-silver">
            {rightIcon}
          </span>
        )}
      </div>

      {(helperText || error) && (
        <p
          className={[
            'mt-1.5 text-xs',
            error ? 'text-danger' : 'text-silver',
          ].join(' ')}
        >
          {error || helperText}
        </p>
      )}
    </div>
  )
})

export default Input
