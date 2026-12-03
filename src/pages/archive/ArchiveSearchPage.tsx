import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, FileBadge2, X } from 'lucide-react'
import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'
import MemorialCardModal from '../../components/memorial/MemorialCardModal'
import ShareStoryButton from '../../components/share/ShareStoryButton'
import { usePageMeta } from '../../lib/seo/usePageMeta'
import { useAsyncData } from '../../hooks/useAsyncData'
import { archiveRepository } from '../../data/repository'
import type { Hero } from '../../data/models'

export default function ArchiveSearchPage() {
  usePageMeta({
    title: 'Explore Heroes | Unsung Heroes of India',
    description: 'Browse portraits and stories of India’s documented heroes of courage and service.',
  })

  const heroState = useAsyncData(() => archiveRepository.getHeroes(), [])
  const serviceState = useAsyncData(() => archiveRepository.getServices(), [])
  const heroes = heroState.data ?? []
  const services = serviceState.data ?? []
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [memorialHero, setMemorialHero] = useState<Hero | null>(null)

  const activeHero = heroes.find((hero) => hero.slug === activeSlug) ?? null
  const serviceName = (hero: Hero) =>
    services.find((service) => service.id === hero.serviceId)?.name ?? hero.serviceId

  useEffect(() => {
    if (!activeSlug || memorialHero) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveSlug(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeSlug, memorialHero])

  return (
    <section className="py-16">
      <Container>
        <div className="rounded border border-antiqueGold/20 bg-bgSecondary/40 p-6 md:p-8">
          <SectionHeading
            eyebrow="EXPLORE ARCHIVE"
            title="Heroes of India"
            subtitle="Click a portrait to open the full story, or generate a printable & shareable memorial card."
          />
          <p className="mt-6 max-w-3xl border-l-2 border-antiqueGold bg-antiqueGold/10 px-4 py-3 text-sm leading-relaxed text-warmIvory">
            <span className="font-medium text-antiqueGold">Many unsung heroes are still waiting to be remembered.</span>{' '}
            This archive will keep growing — more verified stories will be added soon. Know someone who should be here?{' '}
            <Link to="/submit" className="font-medium text-antiqueGold underline decoration-antiqueGold/50 underline-offset-4 hover:text-warmIvory">
              Share their story
            </Link>
            .
          </p>
        </div>

        {heroState.loading || serviceState.loading ? (
          <p className="mt-8 text-textSecondary">Loading archive data...</p>
        ) : null}
        {heroState.error || serviceState.error ? (
          <p className="mt-8 text-red-300">Unable to load archive data: {heroState.error ?? serviceState.error}</p>
        ) : null}

        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {heroes.map((hero) => (
            <button
              key={hero.id}
              type="button"
              onClick={() => setActiveSlug(hero.slug)}
              className="group overflow-hidden rounded border border-antiqueGold/20 bg-surfaceElevated/30 text-left transition hover:border-antiqueGold/50"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-bgPrimary/50">
                {hero.featuredMedia.src ? (
                  <img
                    src={hero.featuredMedia.src}
                    alt={hero.featuredMedia.alt}
                    className="absolute inset-0 h-full w-full object-contain p-4"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-3 text-center text-xs text-textMuted">
                    Portrait pending
                  </div>
                )}
              </div>
              <div className="border-t border-antiqueGold/15 p-3">
                <div className="font-serif text-lg text-warmIvory transition group-hover:text-antiqueGold">
                  {hero.fullName}
                </div>
                <div className="mt-1 text-xs text-textSecondary">{hero.rank}</div>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {activeHero ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 md:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeHero.rank} ${activeHero.fullName} details`}
          onClick={() => setActiveSlug(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-auto rounded border border-antiqueGold/30 bg-bgSecondary p-5 md:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-xs tracking-[0.16em] text-antiqueGold">HERO DETAILS</div>
                <h3 className="mt-1 font-serif text-2xl text-warmIvory md:text-3xl">
                  {activeHero.rank} {activeHero.fullName}
                </h3>
                <p className="mt-2 text-sm text-textSecondary">
                  {serviceName(activeHero)}
                  {activeHero.unit ? ` • ${activeHero.unit}` : ''}
                  {activeHero.state ? ` • ${activeHero.state}` : ''}
                  {` • ${activeHero.historicalPeriod}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlug(null)}
                className="rounded border border-antiqueGold/25 p-2 text-textSecondary hover:text-warmIvory"
                aria-label="Close hero details"
              >
                <X size={15} />
              </button>
            </div>

            <div className="relative mt-4 h-56 overflow-hidden rounded border border-antiqueGold/15 bg-bgPrimary/50">
              {activeHero.featuredMedia.src ? (
                <img
                  src={activeHero.featuredMedia.src}
                  alt={activeHero.featuredMedia.alt}
                  className="absolute inset-0 h-full w-full object-contain p-4"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-textMuted">Portrait pending</div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setMemorialHero(activeHero)}
                className="inline-flex items-center gap-2 rounded border border-antiqueGold/70 bg-antiqueGold/10 px-3 py-2 font-mono text-xs tracking-[0.14em] text-warmIvory transition hover:bg-antiqueGold/20"
              >
                <FileBadge2 size={14} className="text-antiqueGold" />
                MEMORIAL CARD (PRINT / PNG)
              </button>

              <ShareStoryButton
                title={`${activeHero.rank} ${activeHero.fullName}`}
                url={`${window.location.origin}/hero/${activeHero.slug}`}
              />

              <Link
                to={`/hero/${activeHero.slug}`}
                className="inline-flex items-center gap-1.5 rounded border border-antiqueGold/30 px-3 py-2 font-mono text-xs tracking-[0.14em] text-antiqueGold transition hover:bg-surfaceElevated"
              >
                FULL PROFILE <ArrowUpRight size={13} />
              </Link>
            </div>

            {activeHero.award ? (
              <div className="mt-4 rounded border border-antiqueGold/20 bg-surfaceElevated/30 px-3 py-2 text-xs text-antiqueGold">
                {activeHero.award.name}
                {activeHero.award.citationUrl ? (
                  <>
                    {' · '}
                    <a
                      href={activeHero.award.citationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-antiqueGold/40 underline-offset-4"
                    >
                      Citation
                    </a>
                  </>
                ) : null}
              </div>
            ) : null}

            <p className="mt-4 text-sm leading-relaxed text-textSecondary">{activeHero.intro}</p>

            <div className="mt-5 space-y-5">
              {activeHero.storySections.map((section) => {
                const isTribute = section.id === 'sacrifice-and-tribute' || section.id === 'legacy-and-tribute'
                return (
                  <div
                    key={section.id}
                    className={isTribute ? 'rounded border border-antiqueGold/40 bg-antiqueGold/5 p-4' : ''}
                  >
                    {isTribute ? (
                      <div className="mb-1 font-mono text-[10px] tracking-[0.18em] text-antiqueGold">IN MEMORIAM</div>
                    ) : null}
                    <h4 className="font-serif text-xl text-warmIvory">{section.heading}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-textSecondary">{section.content}</p>
                    {section.sources.length ? (
                      <ul className="mt-3 space-y-1">
                        {section.sources.map((source) => (
                          <li key={source.url} className="text-xs text-textMuted">
                            <a
                              href={source.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-antiqueGold underline decoration-antiqueGold/40 underline-offset-4"
                            >
                              {source.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                )
              })}
            </div>

            {activeHero.tags.length ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {activeHero.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-antiqueGold/20 px-2 py-1 text-[11px] font-mono tracking-[0.08em] text-textMuted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {memorialHero ? (
        <MemorialCardModal
          hero={memorialHero}
          serviceName={serviceName(memorialHero)}
          onClose={() => setMemorialHero(null)}
        />
      ) : null}
    </section>
  )
}
