import { forwardRef } from 'react'

const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none'

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

const variants = {
  primary:
    'bg-brand text-white hover:bg-cta active:bg-darkblue focus-visible:ring-brand shadow-sm',
  secondary:
    'bg-surface text-brand hover:bg-accent active:bg-accent/80 border border-border focus-visible:ring-brand shadow-sm',
  outline:
    'border border-border text-navy bg-white hover:border-brand hover:text-brand active:bg-surface focus-visible:ring-brand',
  social:
    'border border-border text-navy bg-white hover:bg-surface active:bg-border/60 focus-visible:ring-brand font-medium',
  ghost:
    'text-brand hover:bg-brand/10 active:bg-brand/20 focus-visible:ring-brand',
  danger:
    'bg-danger text-white hover:bg-danger/90 active:bg-danger/80 focus-visible:ring-danger shadow-sm',
}

const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    leftIcon,
    rightIcon,
    children,
    className = '',
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={loading || props.disabled}
      className={[
        base,
        sizes[size],
        variants[variant],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {loading ? (
        <span className="size-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      {children}
      {!loading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  )
})

export default Button
