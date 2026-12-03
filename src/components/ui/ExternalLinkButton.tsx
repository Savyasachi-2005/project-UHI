import type { MouseEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  href: string
  children: ReactNode
  className?: string
  variant?: 'primary' | 'secondary'
}

/**
 * External CTA that must open in a new tab only.
 * Uses a native <a target="_blank"> — no window.open / location.assign
 * (those can also navigate the current tab in some browsers / previews).
 */
export default function ExternalLinkButton({ href, children, className, variant = 'primary' }: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.stopPropagation()
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={cn(
        'relative z-20 inline-flex cursor-pointer items-center gap-2 rounded border px-4 py-3 font-mono text-xs tracking-[0.16em] transition-colors',
        variant === 'primary'
          ? 'border-antiqueGold/60 text-warmIvory hover:bg-antiqueGold/10'
          : 'border-antiqueGold/35 text-textSecondary hover:border-antiqueGold/60 hover:text-warmIvory',
        className,
      )}
    >
      <span className="pointer-events-none inline-flex items-center gap-2">{children}</span>
    </a>
  )
}
