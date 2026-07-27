import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary: 'bg-brand text-white shadow-glow hover:bg-brand-600 active:scale-[0.98]',
  secondary: 'bg-forest text-white hover:bg-forest-600 active:scale-[0.98]',
  outline:
    'border-2 border-slate-200 bg-white text-slate-900 hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-transparent dark:text-slate-100',
  ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

const Button = forwardRef(function Button(
  { as, to, href, variant = 'primary', size = 'md', className = '', children, ...props },
  ref,
) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  const Component = as || 'button'
  return (
    <Component ref={ref} className={classes} {...props}>
      {children}
    </Component>
  )
})

export default Button
