import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Container from '../../components/layout/Container'
import ReadingProgress from '../../components/reading/ReadingProgress'
import ShareStoryButton from '../../components/share/ShareStoryButton'
import { heroes, services } from '../../data/mock/mockData'
import { usePageMeta } from '../../lib/seo/usePageMeta'
import { useAsyncData } from '../../hooks/useAsyncData'
import { archiveRepository } from '../../data/repository'

export default function HeroProfilePage() {
  const { slug } = useParams<{ slug: string }>()
  const heroState = useAsyncData(() => (slug ? archiveRepository.getHeroBySlug(slug) : Promise.resolve(undefined)), [slug])
  const allHeroesState = useAsyncData(() => archiveRepository.getHeroes(), [])
  const allHeroes = allHeroesState.data ?? heroes
  const hero = heroState.data ?? allHeroes.find((candidate) => candidate.slug === slug)

  if (heroState.loading && !hero) {
    return (
      <Container className="py-16">
        <p className="text-textSecondary">Loading profile...</p>
      </Container>
    )
  }

  if (heroState.error && !hero) {
    return (
      <Container className="py-16">
        <p className="text-red-300">Unable to load profile: {heroState.error}</p>
      </Container>
    )
  }

  if (!hero) {
    return (
      <Container className="py-16">
        <h1 className="font-serif text-4xl">Profile Not Found</h1>
      </Container>
    )
  }

  const related = allHeroes
    .filter((candidate) => candidate.slug !== hero.slug && candidate.serviceId === hero.serviceId)
    .slice(0, 2)
  const relatedFallback =
    related.length > 0 ? related : allHeroes.filter((candidate) => candidate.slug !== hero.slug).slice(0, 2)
  const serviceName = services.find((service) => service.id === hero.serviceId)?.name ?? hero.serviceId
  usePageMeta({
    title: `${hero.rank} ${hero.fullName} | Unsung Heroes of India`,
    description: hero.intro,
  })

  return (
    <>
      <ReadingProgress />
      <section className="border-b border-antiqueGold/20 py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
            <div className="relative mx-auto h-80 w-64 overflow-hidden rounded border border-antiqueGold/40 bg-[#f3efe6] shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:mx-0 sm:h-[22rem] sm:w-72">
              {hero.featuredMedia.src ? (
                <img
                  src={hero.featuredMedia.src}
                  alt={hero.featuredMedia.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex h-full items-center justify-center px-3 text-center text-xs text-stone-600">
                  Portrait pending
                </div>
              )}
            </div>

            <div>
              <div className="text-xs font-mono tracking-[0.2em] text-antiqueGold">HERO PROFILE</div>
              <h1 className="mt-4 max-w-5xl font-serif text-5xl">{hero.rank} {hero.fullName}</h1>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-textSecondary">
                <span>{serviceName}</span>
                <span>•</span>
                <span>{hero.historicalPeriod}</span>
                {hero.award ? (
                  <>
                    <span>•</span>
                    <span>{hero.award.name}</span>
                  </>
                ) : null}
              </div>
              {hero.unit ? <p className="mt-3 text-sm text-textMuted">{hero.unit}</p> : null}
              <p className="mt-6 max-w-3xl text-textSecondary">{hero.intro}</p>
              <div className="mt-6">
                <ShareStoryButton title={`${hero.rank} ${hero.fullName}`} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="grid gap-10 lg:grid-cols-[1fr_280px]">
          <article>
            {hero.storySections.map((section) => (
              <section key={section.id} id={section.id} className="mb-10">
                <h2 className="font-serif text-3xl">{section.heading}</h2>
                <p className="mt-3 text-textSecondary">{section.content}</p>
                <div className="mt-4 rounded border border-antiqueGold/20 bg-surfaceElevated/30 p-4">
                  <div className="font-mono text-xs tracking-[0.14em] text-antiqueGold">SOURCES</div>
                  <ul className="mt-3 space-y-2 text-sm text-textSecondary">
                    {section.sources.map((source) => (
                      <li key={source.url}>
                        <a href={source.url} target="_blank" rel="noreferrer" className="underline decoration-antiqueGold/40 underline-offset-4">
                          {source.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </article>

          <aside className="h-fit rounded border border-antiqueGold/20 bg-surfaceElevated/30 p-4">
            <div className="font-mono text-xs tracking-[0.16em] text-antiqueGold">TABLE OF CONTENTS</div>
            <ul className="mt-3 space-y-2 text-sm">
              {hero.storySections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-textSecondary hover:text-warmIvory">
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      <section className="border-t border-antiqueGold/20 py-12">
        <Container>
          <h3 className="font-serif text-3xl">Related Profiles</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {relatedFallback.map((candidate) => (
              <Link key={candidate.id} to={`/hero/${candidate.slug}`} className="rounded border border-antiqueGold/20 p-4 hover:border-antiqueGold/50">
                <div className="font-serif text-2xl">{candidate.fullName}</div>
                <p className="mt-2 text-sm text-textSecondary">{candidate.intro}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

