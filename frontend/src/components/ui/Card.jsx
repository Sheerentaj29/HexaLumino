export default function Card({
  children,
  className = '',
  padding = true,
  hover = false,
  as: Tag = 'div',
  ...props
}) {
  return (
    <Tag
      className={[
        'bg-white rounded-2xl border border-border shadow-card',
        padding ? 'p-6' : '',
        hover
          ? 'transition-all duration-200 hover:shadow-dropdown hover:-translate-y-0.5 cursor-pointer'
          : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Tag>
  )
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={['mb-4', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3
      className={['text-lg font-semibold text-navy leading-snug', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </h3>
  )
}

export function CardBody({ children, className = '' }) {
  return (
    <div className={['text-sm text-silver leading-relaxed', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className = '' }) {
  return (
    <div
      className={[
        'mt-4 pt-4 border-t border-border flex items-center justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  )
}
