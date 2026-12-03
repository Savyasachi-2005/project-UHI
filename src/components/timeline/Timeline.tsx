import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, ExternalLink, MapPin, Search, Shield, Users } from 'lucide-react'
import type { Hero, Service, ServiceId, TimelineEvent } from '../../data/models'
import Badge from '../ui/Badge'

type TimelineProps = {
  events: TimelineEvent[]
  heroes?: Hero[]
  services?: Service[]
  selectedEra: string
  onEraChange: (era: string) => void
  selectedService?: ServiceId | 'all'
  onServiceChange?: (service: ServiceId | 'all') => void
  searchQuery?: string
  onSearchChange?: (query: string) => void
  showFilters?: boolean
  defaultExpandFirst?: boolean
  maxItemsWhenAll?: number
}

export default function Timeline({
  events,
  heroes = [],
  services = [],
  selectedEra,
  onEraChange,
  selectedService = 'all',
  onServiceChange,
  searchQuery = '',
  onSearchChange,
  showFilters = false,
  defaultExpandFirst = true,
  maxItemsWhenAll,
}: TimelineProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    defaultExpandFirst && events[0] ? [events[0].id] : [],
  )

  const eraOptions = useMemo(() => Array.from(new Set(events.map((event) => event.eraLabel))), [events])

  const heroMap = useMemo(() => {
    const map = new Map<string, Hero>()
    for (const hero of heroes) map.set(hero.slug, hero)
    return map
  }, [heroes])

  const serviceNameMap = useMemo(() => {
    const map = new Map<string, string>()
    for (const service of services) map.set(service.id, service.name)
    return map
  }, [services])

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const matches = events.filter((event) => {
      if (selectedEra !== 'all' && event.eraLabel !== selectedEra) return false
      if (selectedService !== 'all' && !event.serviceIds?.includes(selectedService)) return false
      if (!query) return true

      const linkedNames = event.relatedHeroSlugs
        .map((slug) => heroMap.get(slug))
        .filter((h): h is Hero => Boolean(h))
        .map((h) => `${h.rank} ${h.fullName} ${h.unit ?? ''} ${h.award?.name ?? ''}`)
        .join(' ')

      const haystack = `${event.eraLabel} ${event.title} ${event.summary} ${event.context ?? ''} ${event.theatre ?? ''} ${(event.highlights ?? []).join(' ')} ${linkedNames}`.toLowerCase()
      return haystack.includes(query)
    })

    if (selectedEra === 'all' && !query && selectedService === 'all' && typeof maxItemsWhenAll === 'number') {
      return matches.slice(0, maxItemsWhenAll)
    }

    return matches
  }, [events, selectedEra, selectedService, searchQuery, heroMap, maxItemsWhenAll])

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const allExpanded = filtered.length > 0 && filtered.every((event) => expandedIds.includes(event.id))

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds([])
    } else {
      setExpandedIds(filtered.map((event) => event.id))
    }
  }

  return (
    <div>
      {showFilters ? (
        <div className="mb-8 space-y-4 rounded border border-antiqueGold/20 bg-surfaceElevated/35 p-4 md:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <label className="relative flex-1">
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange?.(event.target.value)}
                placeholder="Search by war, year, theatre, hero name, or award..."
                className="w-full rounded border border-antiqueGold/25 bg-bgPrimary py-2 pl-9 pr-3 text-sm text-warmIvory placeholder:text-textMuted focus:border-antiqueGold focus:outline-none"
              />
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleAll}
                className="rounded border border-antiqueGold/30 px-3 py-2 font-mono text-[11px] tracking-[0.14em] text-antiqueGold transition hover:bg-antiqueGold/10"
              >
                {allExpanded ? 'COLLAPSE ALL' : 'EXPAND ALL'}
              </button>
              {(selectedEra !== 'all' || selectedService !== 'all' || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    onEraChange('all')
                    onServiceChange?.('all')
                    onSearchChange?.('')
                  }}
                  className="rounded border border-antiqueGold/20 px-3 py-2 font-mono text-[11px] tracking-[0.14em] text-textSecondary transition hover:text-warmIvory"
                >
                  RESET
                </button>
              )}
            </div>
          </div>

          {onServiceChange && services.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-[10px] tracking-[0.18em] text-textMuted">SERVICE:</span>
              <button
                type="button"
                onClick={() => onServiceChange('all')}
                className={`rounded border px-2.5 py-1 font-mono text-[11px] tracking-[0.12em] transition ${
                  selectedService === 'all'
                    ? 'border-antiqueGold bg-antiqueGold/15 text-antiqueGold'
                    : 'border-antiqueGold/20 text-textSecondary hover:border-antiqueGold/40'
                }`}
              >
                ALL FORCES
              </button>
              {services.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onServiceChange(service.id)}
                  className={`rounded border px-2.5 py-1 font-mono text-[11px] tracking-[0.12em] transition ${
                    selectedService === service.id
                      ? 'border-antiqueGold bg-antiqueGold/15 text-antiqueGold'
                      : 'border-antiqueGold/20 text-textSecondary hover:border-antiqueGold/40'
                  }`}
                >
                  {service.name.toUpperCase()}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onEraChange('all')}
            className={`rounded border px-3 py-1.5 text-xs font-mono tracking-[0.14em] transition ${
              selectedEra === 'all'
                ? 'border-antiqueGold bg-antiqueGold/15 text-antiqueGold'
                : 'border-antiqueGold/20 text-textSecondary hover:border-antiqueGold/40'
            }`}
          >
            ALL ERAS ({events.length})
          </button>
          {eraOptions.map((era) => (
            <button
              type="button"
              key={era}
              onClick={() => onEraChange(era)}
              className={`rounded border px-3 py-1.5 text-xs font-mono tracking-[0.14em] transition ${
                selectedEra === era
                  ? 'border-antiqueGold bg-antiqueGold/15 text-antiqueGold'
                  : 'border-antiqueGold/20 text-textSecondary hover:border-antiqueGold/40'
              }`}
            >
              {era}
            </button>
          ))}
        </div>

        {!showFilters && filtered.length > 0 ? (
          <button
            type="button"
            onClick={toggleAll}
            className="rounded border border-antiqueGold/25 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-antiqueGold transition hover:bg-antiqueGold/10"
          >
            {allExpanded ? 'COLLAPSE ALL' : 'EXPAND ALL'}
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded border border-antiqueGold/20 bg-surfaceElevated/35 p-8 text-center">
          <p className="font-serif text-2xl text-warmIvory">No timeline milestones match your filter.</p>
          <p className="mt-2 text-sm text-textSecondary">Try clearing your search or selecting All Eras.</p>
        </div>
      ) : (
        <div className="relative space-y-6 border-l border-antiqueGold/30 pl-6 md:pl-8">
          {filtered.map((event) => {
            const isExpanded = expandedIds.includes(event.id)
            const linkedHeroes = event.relatedHeroSlugs
              .map((slug) => heroMap.get(slug))
              .filter((hero): hero is Hero => Boolean(hero))

            return (
              <article
                key={event.id}
                className={`relative rounded border transition ${
                  isExpanded
                    ? 'border-antiqueGold/55 bg-surfaceElevated/65 shadow-goldSoft'
                    : 'border-antiqueGold/20 bg-surfaceElevated/40 hover:border-antiqueGold/45'
                }`}
              >
                <span
                  aria-hidden
                  className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 md:-left-[39px] ${
                    isExpanded ? 'border-antiqueGold bg-antiqueGold' : 'border-antiqueGold bg-bgPrimary'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => toggleExpanded(event.id)}
                  aria-expanded={isExpanded}
                  className="w-full p-5 text-left md:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge>
                          {event.yearStart}
                          {event.yearEnd ? `–${event.yearEnd}` : ''}
                        </Badge>
                        {event.theatre ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.1em] text-textMuted">
                            <MapPin size={12} className="text-antiqueGold" />
                            {event.theatre}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-3 font-serif text-2xl text-warmIvory md:text-3xl">{event.title}</h3>
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-textSecondary">{event.summary}</p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded border border-antiqueGold/30 px-2.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-antiqueGold">
                      {isExpanded ? (
                        <>
                          CLOSE <ChevronUp size={14} />
                        </>
                      ) : (
                        <>
                          EXPLORE <ChevronDown size={14} />
                        </>
                      )}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-antiqueGold/15 pt-3 text-xs font-mono tracking-[0.12em] text-textMuted">
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={13} className="text-antiqueGold" />
                      LINKED PROFILES: {event.relatedHeroSlugs.length}
                    </span>
                    {event.serviceIds?.length ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Shield size={13} className="text-antiqueGold" />
                        {event.serviceIds.map((id) => serviceNameMap.get(id) ?? id).join(' · ')}
                      </span>
                    ) : null}
                  </div>
                </button>

                {isExpanded ? (
                  <div className="border-t border-antiqueGold/20 bg-bgPrimary/40 p-5 md:p-6">
                    {event.context ? (
                      <div>
                        <div className="font-mono text-[11px] tracking-[0.16em] text-antiqueGold">HISTORICAL CONTEXT</div>
                        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-textSecondary">{event.context}</p>
                      </div>
                    ) : null}

                    {event.highlights?.length ? (
                      <div className="mt-5">
                        <div className="font-mono text-[11px] tracking-[0.16em] text-antiqueGold">DOCUMENTED MILESTONES</div>
                        <ul className="mt-2 space-y-2">
                          {event.highlights.map((item) => (
                            <li
                              key={item}
                              className="border-l-2 border-antiqueGold/50 bg-surfaceElevated/35 px-3 py-2 text-sm leading-relaxed text-warmIvory/90"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {linkedHeroes.length > 0 ? (
                      <div className="mt-6">
                        <div className="font-mono text-[11px] tracking-[0.16em] text-antiqueGold">
                          HEROES CONNECTED TO THIS PERIOD
                        </div>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {linkedHeroes.map((hero) => (
                            <Link
                              key={hero.slug}
                              to={`/hero/${hero.slug}`}
                              className="group flex items-center gap-3 rounded border border-antiqueGold/25 bg-surfaceElevated/45 p-3 transition hover:border-antiqueGold/60"
                            >
                              <div className="flex h-14 w-12 shrink-0 items-center justify-center overflow-hidden rounded border border-antiqueGold/20 bg-bgPrimary/70">
                                {hero.featuredMedia.src ? (
                                  <img
                                    src={hero.featuredMedia.src}
                                    alt={hero.featuredMedia.alt}
                                    className="h-full w-full object-contain object-center p-0.5"
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                  />
                                ) : (
                                  <div className="flex h-full items-center justify-center font-mono text-[10px] text-antiqueGold">
                                    {hero.fullName
                                      .split(' ')
                                      .slice(0, 2)
                                      .map((p) => p[0])
                                      .join('')}
                                  </div>
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="truncate font-serif text-lg text-warmIvory group-hover:text-antiqueGold">
                                  {hero.fullName}
                                </div>
                                <div className="truncate text-xs text-textSecondary">{hero.rank}</div>
                                {hero.award ? (
                                  <div className="mt-0.5 truncate font-mono text-[10px] tracking-[0.08em] text-antiqueGold">
                                    {hero.award.name}
                                  </div>
                                ) : null}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {event.sources.length > 0 ? (
                      <div className="mt-6 border-t border-antiqueGold/15 pt-4">
                        <div className="font-mono text-[11px] tracking-[0.16em] text-antiqueGold">VERIFIED SOURCES</div>
                        <ul className="mt-2 flex flex-wrap gap-4">
                          {event.sources.map((source) => (
                            <li key={source.url}>
                              <a
                                href={source.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-textSecondary underline decoration-antiqueGold/40 underline-offset-4 hover:text-antiqueGold"
                              >
                                {source.title}
                                <ExternalLink size={11} />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
