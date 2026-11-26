import { LoaderCircle } from 'lucide-react'

const VARIANTS = {
  primary: 'bg-green text-bond hover:bg-green-hover',
  secondary: 'border border-ink/25 bg-bond text-ink hover:border-ink',
  approve: 'bg-approved text-bond hover:brightness-110',
  reject: 'border-2 border-rejected bg-bond text-rejected hover:bg-rejected-soft',
  ghost: 'text-muted hover:bg-sunk hover:text-ink',
}

const SIZES = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-[15px]',
}

export default function Button({ as: Component = 'button', variant = 'primary', size = 'md', loading = false, className = '', children, disabled, ...props }) {
  const isButton = Component === 'button'
  return (
    <Component
      className={`inline-flex items-center gap-2 rounded-[4px] font-semibold whitespace-nowrap transition disabled:cursor-not-allowed disabled:opacity-50 ${
        className.includes('justify-') ? '' : 'justify-center'
      } ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      disabled={isButton ? disabled || loading : undefined}
      type={isButton ? props.type ?? 'button' : undefined}
      {...props}
    >
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      {children}
    </Component>
  )
}
