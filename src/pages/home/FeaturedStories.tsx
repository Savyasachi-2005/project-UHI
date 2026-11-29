import { featuredHeroSlugs, heroes } from '../../data/mock/mockData'
import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'
import IconLink from '../../components/ui/IconLink'
import Badge from '../../components/ui/Badge'

export default function FeaturedStories() {
  const featured = featuredHeroSlugs
    .map((slug) => heroes.find((hero) => hero.slug === slug))
    .filter((hero): hero is NonNullable<typeof hero> => Boolean(hero))

  return (
    <section className="border-y border-antiqueGold/20 bg-bgSecondary/60 py-20">
      <Container>
        <SectionHeading
          eyebrow="FEATURED STORIES"
          title="THE STORIES WE MUST NEVER FORGET."
          subtitle="A curated reading path into lives of courage, duty, and sacrifice."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featured.map((hero, index) => (
            <article
              key={hero.id}
              className={`group overflow-hidden rounded border border-antiqueGold/20 bg-bgPrimary/40 transition hover:border-antiqueGold/45 ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              <div
                className={`relative h-48 bg-cover bg-center ${index === 0 ? 'md:h-64' : ''}`}
                style={{
                  backgroundImage: hero.featuredMedia.src
                    ? `linear-gradient(rgba(11,13,14,0.25), rgba(11,13,14,0.65)), url('${hero.featuredMedia.src}')`
                    : index % 2 === 0
                      ? "linear-gradient(rgba(11,13,14,0.25), rgba(11,13,14,0.65)), url('https://images.unsplash.com/photo-1521292270410-a8c4d716d518?auto=format&fit=crop&w=1600&q=80')"
                      : "linear-gradient(rgba(11,13,14,0.25), rgba(11,13,14,0.65)), url('https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1600&q=80')",
                }}
              />
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{hero.rank.toUpperCase()}</Badge>
                  <Badge>{hero.historicalPeriod}</Badge>
                  <Badge>{hero.serviceId.replaceAll('-', ' ').toUpperCase()}</Badge>
                </div>
                <h3 className="mt-4 font-serif text-3xl transition group-hover:text-antiqueGold">{hero.fullName}</h3>
                <p className="mt-3 max-w-3xl text-textSecondary">{hero.intro}</p>
                <div className="mt-5">
                  <IconLink to={`/hero/${hero.slug}`} label="READ THEIR STORY" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
