const variants = {
  brand:     'bg-brand/10 text-brand border-brand/20',
  cta:       'bg-cta/10 text-cta border-cta/20',
  accent:    'bg-accent/10 text-[#0fa3b3] border-accent/20',
  honey:     'bg-honey/10 text-honey border-honey/20',
  canary:    'bg-canary/20 text-[#b07a00] border-canary/40',
  silver:    'bg-silver/10 text-silver border-silver/20',
  danger:    'bg-danger/10 text-danger border-danger/20',
  navy:      'bg-navy/10 text-navy border-navy/20',
  success:   'bg-emerald-50 text-emerald-700 border-emerald-200',
}

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm',
}

export default function Badge({
  children,
  variant = 'brand',
  size = 'md',
  dot = false,
  className = '',
}) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full border font-medium',
        sizes[size],
        variants[variant] || variants.brand,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {dot && (
        <span
          className="size-1.5 rounded-full bg-current shrink-0"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
