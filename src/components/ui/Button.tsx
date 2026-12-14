import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'lime' | 'dark' | 'outline' | 'ghost-link'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  lime: 'neon-btn-primary border border-ink bg-lime text-ink hover:-translate-y-0.5 hover:bg-lime-hover active:translate-y-0',
  dark: 'neon-btn-primary border border-ink bg-ink text-canvas hover:bg-lime hover:text-ink dark:border-theme-border dark:bg-theme-elevated dark:text-theme-text dark:hover:border-lime dark:hover:bg-lime dark:hover:text-ink',
  outline:
    'border border-theme-border-strong bg-theme-card text-theme-text hover:bg-ink hover:text-canvas dark:hover:border-lime dark:hover:bg-theme-elevated dark:hover:text-lime',
  'ghost-link':
    'border-b border-theme-border-strong px-1 text-theme-text hover:border-theme-secondary hover:text-theme-secondary dark:border-theme-secondary dark:hover:border-lime dark:hover:text-lime',
}

interface BaseProps {
  variant?: ButtonVariant
  children: ReactNode
  className?: string
}

type AnchorButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

export function Button(props: AnchorButtonProps | NativeButtonProps) {
  const { variant = 'lime', children, className = '' } = props
  const shared = `inline-flex min-h-[48px] max-w-full items-center justify-center gap-2 text-center font-display text-sm font-bold tracking-tight transition-all duration-150 min-[375px]:text-base ${
    variant === 'ghost-link' ? 'py-2 font-sans font-medium' : 'px-4 py-3 min-[375px]:px-6'
  } ${VARIANT_CLASSES[variant]} ${className}`

  if (typeof props.href === 'string') {
    const { variant: _v, children: _c, className: _cls, ...anchorProps } = props
    return (
      <a {...anchorProps} className={shared}>
        {children}
      </a>
    )
  }

  const { variant: _v, children: _c, className: _cls, type = 'button', ...buttonProps } = props
  return (
    <button type={type} {...buttonProps} className={shared}>
      {children}
    </button>
  )
}
