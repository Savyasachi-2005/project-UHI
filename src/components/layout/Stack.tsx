import type { ReactNode } from 'react'

type StackProps = {
  children: ReactNode
  gapClassName?: string
  className?: string
}

export default function Stack({ children, gapClassName = 'gap-4', className }: StackProps) {
  return <div className={`flex flex-col ${gapClassName} ${className ?? ''}`}>{children}</div>
}

