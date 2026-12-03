import { Home, Users, Shield, Clock, Info, PenLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NavBar } from '@/components/ui/tubelight-navbar'

const navItems = [
  { name: 'Home', url: '/', icon: Home },
  { name: 'Explore', url: '/explore', icon: Users },
  { name: 'Forces', url: '/forces', icon: Shield },
  { name: 'Timeline', url: '/timeline', icon: Clock },
  { name: 'About', url: '/about', icon: Info },
  { name: 'Submit', url: '/submit', icon: PenLine, highlight: true },
]

export default function SiteHeader() {
  return (
    <>
      <div className="pointer-events-none fixed left-4 top-4 z-40 hidden sm:block">
        <Link
          to="/"
          className="pointer-events-auto font-mono text-[10px] tracking-[0.2em] text-warmIvory/80 transition-colors hover:text-antiqueGold"
        >
          UNSUNG HEROES OF INDIA
        </Link>
      </div>
      <NavBar items={navItems} />
    </>
  )
}
