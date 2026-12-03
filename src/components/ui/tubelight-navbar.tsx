import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface NavItem {
  name: string
  url: string
  icon: LucideIcon
  /** Visually emphasize this item (e.g. Submit / CTA). */
  highlight?: boolean
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

export function NavBar({ items, className }: NavBarProps) {
  const location = useLocation()
  const activeFromRoute =
    items.find((item) =>
      item.url === '/'
        ? location.pathname === '/'
        : location.pathname === item.url || location.pathname.startsWith(`${item.url}/`),
    )?.name ?? items[0]?.name

  const [activeTab, setActiveTab] = useState(activeFromRoute)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setActiveTab(activeFromRoute)
  }, [activeFromRoute])

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div
      className={cn(
        // Important: do not set top and bottom together — that stretches a full-height hit box
        // and blocks clicks on page content under the centered nav.
        'pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 sm:bottom-auto sm:top-6',
        className,
      )}
      data-mobile={isMobile ? 'true' : 'false'}
    >
      <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-border bg-background/5 px-1 py-1 shadow-lg backdrop-blur-lg sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name
          const isHighlight = Boolean(item.highlight)

          return (
            <Link
              key={item.name}
              to={item.url}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                'relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-6',
                isHighlight
                  ? cn(
                      'border border-primary/70 bg-primary/15 text-primary shadow-[0_0_0_1px_rgba(198,164,106,0.25)]',
                      'hover:bg-primary/25 hover:text-warmIvory',
                      isActive && 'bg-primary/30 text-warmIvory',
                    )
                  : cn('text-foreground/80 hover:text-primary', isActive && 'bg-muted text-primary'),
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={isHighlight ? 2.75 : 2.5} aria-hidden />
              </span>
              {isActive && !isHighlight ? (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 -z-10 w-full rounded-full bg-primary/5"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-2 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-primary">
                    <div className="absolute -left-2 -top-2 h-6 w-12 rounded-full bg-primary/20 blur-md" />
                    <div className="absolute -top-1 h-6 w-8 rounded-full bg-primary/20 blur-md" />
                    <div className="absolute left-2 top-0 h-4 w-4 rounded-full bg-primary/20 blur-sm" />
                  </div>
                </motion.div>
              ) : null}
              {isActive && isHighlight ? (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 -z-10 w-full rounded-full bg-primary/10"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-2 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-primary">
                    <div className="absolute -left-2 -top-2 h-6 w-12 rounded-full bg-primary/25 blur-md" />
                  </div>
                </motion.div>
              ) : null}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
