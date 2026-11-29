import type { TimelineEvent } from '../../data/models'
import Badge from '../ui/Badge'

type TimelineProps = {
  events: TimelineEvent[]
  selectedEra: string
  onEraChange: (era: string) => void
}

export default function Timeline({ events, selectedEra, onEraChange }: TimelineProps) {
  const eraOptions = Array.from(new Set(events.map((event) => event.eraLabel)))
  const filtered = selectedEra === 'all' ? events : events.filter((event) => event.eraLabel === selectedEra)

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onEraChange('all')}
          className={`rounded border px-3 py-1.5 text-xs font-mono tracking-[0.14em] ${selectedEra === 'all' ? 'border-antiqueGold text-antiqueGold' : 'border-antiqueGold/20 text-textSecondary'}`}
        >
          ALL ERAS
        </button>
        {eraOptions.map((era) => (
          <button
            type="button"
            key={era}
            onClick={() => onEraChange(era)}
            className={`rounded border px-3 py-1.5 text-xs font-mono tracking-[0.14em] ${selectedEra === era ? 'border-antiqueGold text-antiqueGold' : 'border-antiqueGold/20 text-textSecondary'}`}
          >
            {era}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((event) => (
          <article key={event.id} className="group rounded border border-antiqueGold/20 bg-surfaceElevated/45 p-5 transition hover:border-antiqueGold/50">
            <Badge>
              {event.yearStart}
              {event.yearEnd ? `-${event.yearEnd}` : ''}
            </Badge>
            <h3 className="mt-3 font-serif text-2xl transition group-hover:text-antiqueGold">{event.title}</h3>
            <p className="mt-2 text-sm text-textSecondary">{event.summary}</p>
            <div className="mt-4 h-px w-full bg-antiqueGold/20" />
            <div className="mt-3 text-xs font-mono tracking-[0.15em] text-textMuted">
              RELATED PROFILES: {event.relatedHeroSlugs.length}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

