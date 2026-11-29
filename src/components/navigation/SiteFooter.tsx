import { Link } from 'react-router-dom'
import Container from '../layout/Container'

const footerLinks = [
  { to: '/explore', label: 'Explore Heroes' },
  { to: '/forces', label: 'Defence Forces' },
  { to: '/timeline', label: 'Defence Timeline' },
  { to: '/about', label: 'About the Project' },
  { to: '/submit', label: 'Submit a Story' },
]

export default function SiteFooter() {
  return (
    <footer className="border-t border-antiqueGold/20 bg-bgSecondary/70">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="font-mono text-xs tracking-[0.2em] text-antiqueGold">UNSUNG HEROES OF INDIA</div>
            <p className="mt-3 max-w-md text-sm text-textSecondary">
              Some gave their lives. Some gave their entire lives. India remembers.
            </p>
            <p className="mt-6 text-sm text-warmIvory">Built to preserve stories. Dedicated to those who served.</p>
            <p className="mt-4 max-w-md text-xs text-textMuted">
              Independent memorial archive. No official government affiliation or endorsement is implied.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {footerLinks.map((item) => (
              <Link key={item.to} to={item.to} className="font-mono text-xs tracking-[0.14em] text-textSecondary hover:text-warmIvory">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-antiqueGold/15 pt-4 text-xs text-textMuted">Sources and methodology available on request for editorial verification.</div>
      </Container>
    </footer>
  )
}

