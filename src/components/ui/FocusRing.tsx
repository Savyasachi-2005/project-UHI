import type { ReactNode } from 'react'

type FocusRingProps = {
  children: ReactNode
  className?: string
}

export default function FocusRing({ children, className }: FocusRingProps) {
  return (
    <span className={`rounded-sm focus-within:outline focus-within:outline-2 focus-within:outline-antiqueGold/80 ${className ?? ''}`}>
      {children}
    </span>
  )
}

