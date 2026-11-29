import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type CommonProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never }
type LinkButtonProps = CommonProps & { to: string }

function variantClass(variant: CommonProps['variant']) {
  switch (variant) {
    case 'secondary':
      return 'border-antiqueGold/40 text-warmIvory hover:bg-surfaceElevated'
    case 'ghost':
      return 'border-transparent text-textSecondary hover:text-warmIvory hover:border-antiqueGold/20'
    default:
      return 'border-antiqueGold/70 bg-antiqueGold/10 text-warmIvory hover:bg-antiqueGold/20'
  }
}

export default function Button(props: ButtonProps | LinkButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-sm border px-4 py-2.5 font-mono text-xs tracking-[0.18em] transition-colors ${variantClass(props.variant)} ${props.className ?? ''}`

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {props.children}
      </Link>
    )
  }

  const { children, variant: _variant, className: _className, ...buttonProps } = props

  return (
    <button type="button" {...buttonProps} className={classes}>
      {children}
    </button>
  )
}

