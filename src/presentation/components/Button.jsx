import './Button.css'

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const sizeClass = size === 'sm' ? 'btn--sm' : ''
  return (
    <Component
      className={`btn btn--${variant} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  )
}
