import { useState } from 'react'
import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'
import Timeline from '../../components/timeline/Timeline'
import { archiveRepository } from '../../data/repository'
import type { ServiceId } from '../../data/models'
import { useAsyncData } from '../../hooks/useAsyncData'
import { usePageMeta } from '../../lib/seo/usePageMeta'

export default function TimelinePage() {
  usePageMeta({
    title: 'Defence Timeline | Unsung Heroes of India',
    description: 'Explore India’s defence milestones from 1947 to the present, linked with documented hero profiles and official sources.',
  })

  const [selectedEra, setSelectedEra] = useState('all')
  const [selectedService, setSelectedService] = useState<ServiceId | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const eventsState = useAsyncData(() => archiveRepository.getTimelineEvents(), [])
  const heroesState = useAsyncData(() => archiveRepository.getHeroes(), [])
  const servicesState = useAsyncData(() => archiveRepository.getServices(), [])

  const events = eventsState.data ?? []
  const heroes = heroesState.data ?? []
  const services = servicesState.data ?? []

  return (
    <section className="py-16">
      <Container>
        <div className="rounded border border-antiqueGold/20 bg-bgSecondary/40 p-6 md:p-8">
          <SectionHeading
            eyebrow="INTERACTIVE CHRONOLOGY"
            title="DECADES OF SERVICE. GENERATIONS OF COURAGE."
            subtitle="Explore documented wars, maritime missions, border stands, and humanitarian rescues from 1947 to the present. Open any milestone to view its heroes and official sources."
          />

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded border border-antiqueGold/20 bg-bgPrimary/50 px-4 py-3">
              <div className="font-mono text-[10px] tracking-[0.18em] text-textMuted">DOCUMENTED MILESTONES</div>
              <div className="mt-1 font-serif text-2xl text-antiqueGold">{events.length}</div>
            </div>
            <div className="rounded border border-antiqueGold/20 bg-bgPrimary/50 px-4 py-3">
              <div className="font-mono text-[10px] tracking-[0.18em] text-textMuted">TIMESPAN COVERED</div>
              <div className="mt-1 font-serif text-2xl text-warmIvory">1947 — Present</div>
            </div>
            <div className="rounded border border-antiqueGold/20 bg-bgPrimary/50 px-4 py-3">
              <div className="font-mono text-[10px] tracking-[0.18em] text-textMuted">LINKED HERO PROFILES</div>
              <div className="mt-1 font-serif text-2xl text-antiqueGold">{heroes.length}</div>
            </div>
          </div>
        </div>

        {eventsState.loading ? (
          <p className="mt-8 text-textSecondary">Loading timeline milestones...</p>
        ) : eventsState.error ? (
          <p className="mt-8 text-red-300">Unable to load timeline: {eventsState.error}</p>
        ) : (
          <div className="mt-10">
            <Timeline
              events={events}
              heroes={heroes}
              services={services}
              selectedEra={selectedEra}
              onEraChange={setSelectedEra}
              selectedService={selectedService}
              onServiceChange={setSelectedService}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              showFilters
              defaultExpandFirst
            />
          </div>
        )}
      </Container>
    </section>
  )
}
