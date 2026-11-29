import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Shield } from 'lucide-react'
import Container from '../layout/Container'

const links = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Heroes' },
  { to: '/forces', label: 'Defence Forces' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/about', label: 'About the Archive' },
]

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `font-mono text-xs tracking-[0.16em] transition-colors ${isActive ? 'text-antiqueGold' : 'text-textSecondary hover:text-warmIvory'}`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </>
  )
}

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        isScrolled ? 'border-antiqueGold/20 bg-bgPrimary/95 backdrop-blur' : 'border-transparent bg-transparent'
      }`}
    >
      <Container className="py-3">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-antiqueGold/60 bg-bgSecondary text-antiqueGold">
              <Shield size={14} />
            </span>
            <span className="font-mono text-xs tracking-[0.2em] text-warmIvory">UNSUNG HEROES OF INDIA</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <NavItems />
          </nav>

          <button
            type="button"
            className="rounded border border-antiqueGold/40 px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-warmIvory md:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            MENU
          </button>
        </div>

        {mobileOpen ? (
          <nav className="mt-3 flex flex-col gap-3 border-t border-antiqueGold/20 pt-3 md:hidden">
            <NavItems onNavigate={() => setMobileOpen(false)} />
          </nav>
        ) : null}
      </Container>
    </header>
  )
}

