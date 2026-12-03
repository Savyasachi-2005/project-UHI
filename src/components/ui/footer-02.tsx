// Rounded Top Footer from Hirael <https://hirael.com/blocks/footer/footer-02>
// MIT · Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael

import { ArrowRight, Shield } from 'lucide-react'
import * as React from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type FooterLink =
  | { label: string; href: string; status: 'live' }
  | { label: string; status: 'soon'; note?: string }

interface FooterColumn {
  title: string
  href?: string
  links: readonly FooterLink[]
}

const ENTER =
  'animate-in fade-in slide-in-from-bottom-4 duration-500 [animation-timing-function:cubic-bezier(0.22,1,0.36,1)] fill-mode-both motion-reduce:animate-none'

const stagger = (index: number): React.CSSProperties => ({ animationDelay: `${index * 60}ms` })

const COLUMNS: readonly FooterColumn[] = [
  {
    title: 'Explore',
    href: '/explore',
    links: [
      { label: 'Home', href: '/', status: 'live' },
      { label: 'All Heroes', href: '/explore', status: 'live' },
      { label: 'Defence Forces', href: '/forces', status: 'live' },
      { label: 'Timeline', href: '/timeline', status: 'live' },
      { label: 'About the Project', href: '/about', status: 'live' },
    ],
  },
  {
    title: 'Contribute',
    href: '/submit',
    links: [
      { label: 'Submit a Story', href: '/submit', status: 'live' },
      { label: 'GitHub Repository', href: 'https://github.com/Savyasachi-2005/project-UHI', status: 'live' },
      { label: 'Suggest a Correction', status: 'soon', note: 'Form flow planned' },
      { label: 'Volunteer as Editor', status: 'soon' },
    ],
  },
  {
    title: 'Coming soon',
    links: [
      { label: 'Featured Stories hub', status: 'soon' },
      { label: 'Discover by Region', status: 'soon' },
      { label: 'Sources & methodology', status: 'soon' },
      { label: 'Awards & citations index', status: 'soon' },
      { label: 'Privacy & terms', status: 'soon' },
    ],
  },
]

interface BrandMarkProps {
  className?: string
}

const BrandMark = ({ className }: BrandMarkProps) => {
  return <Shield aria-hidden className={className} strokeWidth={1.75} />
}

function FooterItem({ link }: { link: FooterLink }) {
  if (link.status === 'soon') {
    return (
      <span className="group flex flex-col gap-0.5">
        <span className="inline-flex flex-wrap items-center gap-2 text-sm text-muted-foreground/55">
          {link.label}
          <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/70">
            Coming soon
          </span>
        </span>
        <span className="text-[11px] text-muted-foreground/45">{link.note ?? 'We will work on this'}</span>
      </span>
    )
  }

  const isExternal = link.href.startsWith('http')

  if (isExternal) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        {link.label}
      </a>
    )
  }

  return (
    <Link to={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
      {link.label}
    </Link>
  )
}

const Footer02 = () => {
  return (
    <footer data-slot="footer" className="relative mx-2 rounded-t-3xl border-t border-border bg-background xl:mx-4">
      <div data-slot="footer-inner" className="relative mx-auto w-full max-w-[1480px] px-4 py-12 lg:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(35%_128px_at_50%_0%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent)]"
        />

        <div className="relative flex flex-col gap-10 lg:flex-row">
          <div data-slot="footer-brand" className={cn(ENTER, 'flex flex-col gap-3 lg:w-1/3')}>
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[-0.02em] text-foreground">
              <BrandMark className="size-5 text-primary" />
              Unsung Heroes of India
            </span>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Some gave their lives. Some gave their entire lives. An independent memorial archive dedicated to those who
              served.
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-muted-foreground/70">
              Some sections below are planned and not live yet — we are building them next.
            </p>
          </div>

          <nav
            data-slot="footer-nav"
            aria-label="Footer"
            className="grid flex-1 grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3"
          >
            {COLUMNS.map((col, index) => (
              <div data-slot="footer-column" key={col.title} style={stagger(index + 1)} className={ENTER}>
                {col.href ? (
                  <Link
                    to={col.href}
                    className="text-sm font-semibold text-foreground transition-colors duration-150 hover:text-muted-foreground"
                  >
                    {col.title}
                  </Link>
                ) : (
                  <span className="text-sm font-semibold text-foreground">{col.title}</span>
                )}
                <ul className="mt-3 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <FooterItem link={link} />
                    </li>
                  ))}
                </ul>

                {col.title === 'Contribute' ? (
                  <Link
                    to="/submit"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/70 bg-primary/15 px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-primary transition-colors hover:bg-primary/25 hover:text-warmIvory"
                  >
                    SUBMIT A STORY
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                ) : null}
              </div>
            ))}
          </nav>
        </div>

        <div
          data-slot="footer-meta"
          style={stagger(4)}
          className={cn(
            ENTER,
            'relative mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6',
            'sm:flex-row sm:items-center',
          )}
        >
          <p className="text-xs text-muted-foreground">
            © 2026 Unsung Heroes of India. Independent archive — no official affiliation implied.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/about" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              About
            </Link>
            <Link
              to="/submit"
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/60 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/20 hover:text-warmIvory"
            >
              Submit
              <ArrowRight className="size-3" aria-hidden />
            </Link>
            <a
              href="https://github.com/Savyasachi-2005/project-UHI"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <Link to="/explore" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Explore
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer02
