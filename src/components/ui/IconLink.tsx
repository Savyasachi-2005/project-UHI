import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type IconLinkProps = {
  to: string
  label: string
  icon?: ReactNode
  className?: string
}

export default function IconLink({ to, label, icon, className }: IconLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 border-b border-antiqueGold/40 pb-1 text-xs font-mono tracking-[0.18em] text-antiqueGold hover:text-warmIvory ${className ?? ''}`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}

