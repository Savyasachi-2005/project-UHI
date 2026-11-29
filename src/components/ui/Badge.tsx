import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
}

export default function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex items-center rounded-sm border border-antiqueGold/30 bg-surfaceElevated px-2 py-1 font-mono text-[10px] tracking-[0.16em] text-textSecondary">
      {children}
    </span>
  )
}

