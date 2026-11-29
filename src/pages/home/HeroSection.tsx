import { motion } from 'framer-motion'
import Button from '../../components/ui/Button'
import Container from '../../components/layout/Container'

export default function HeroSection() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden border-b border-antiqueGold/20">
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage:
            "linear-gradient(rgba(11,13,14,0.76), rgba(11,13,14,0.88)), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHesOyRZl6K6E9KkShu0v70V2BXycdOPHY24l6f1Eu03fO-vSBAM44C8Hh&s=10')",
          backgroundPosition: 'center 35%',
        }}
        aria-hidden
      />
      <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_center,transparent_0,transparent_1px,rgba(255,255,255,0.18)_1px)] [background-size:3px_3px]" />
      <div className="absolute inset-0 bg-gradient-to-t from-bgPrimary via-transparent to-bgPrimary/30" />

      <motion.div
        aria-hidden
        className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-antiqueGold/20 blur-3xl"
        animate={{ x: [0, 20, -10, 0], y: [0, -10, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-slate-300/10 blur-3xl"
        animate={{ x: [0, -16, 8, 0], y: [0, 14, -8, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      <Container className="relative z-10 flex min-h-[88vh] flex-col justify-center py-20">
        <div className="max-w-4xl">
          <p className="font-mono text-xs tracking-[0.28em] text-antiqueGold">A TRIBUTE TO THE COURAGEOUS</p>
          <h1 className="mt-5 font-serif text-5xl leading-[0.95] text-warmIvory sm:text-6xl md:text-7xl">
            THEY STOOD
            <br />
            BETWEEN US
            <br />
            <span className="text-antiqueGold">AND THE UNKNOWN.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base text-textSecondary sm:text-lg">
            Across mountains, oceans, deserts and skies, generations of Indians dedicated their lives to protecting a nation.
            Their stories deserve to live beyond history books.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/explore">EXPLORE THEIR STORIES</Button>
            <Button to="/about" variant="secondary">
              DISCOVER THE ARCHIVE
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <span className="rounded border border-antiqueGold/25 bg-bgPrimary/45 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-textSecondary">
              VERIFIED SOURCES FIRST
            </span>
            <span className="rounded border border-antiqueGold/25 bg-bgPrimary/45 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-textSecondary">
              1947 — PRESENT
            </span>
          </div>
          <div className="mt-12 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-textSecondary">
            <span>1947</span>
            <span className="text-antiqueGold">—</span>
            <span>PRESENT</span>
          </div>
          <div className="mt-8 flex items-center gap-3 text-textMuted">
            <span className="h-6 w-px bg-antiqueGold/50" />
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll to explore</span>
          </div>
        </div>
      </Container>
    </section>
  )
}

