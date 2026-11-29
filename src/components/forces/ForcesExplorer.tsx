import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../layout/SectionHeading'
import Button from '../ui/Button'
import GlassFolder from '../ui/glass-folder-cards'
import { forceCards, type ForceCard } from '../../data/content/loadForces'

type ForcesExplorerProps = {
  sectionId?: string
  eyebrow?: string
  title?: string
  subtitle?: string
  limit?: number
  showExploreMore?: boolean
  className?: string
}

export default function ForcesExplorer({
  sectionId = 'forces',
  eyebrow = 'DEFENCE FORCES',
  title = 'ONE NATION. MANY GUARDIANS.',
  subtitle = 'Explore each service through interactive archival folders.',
  limit,
  showExploreMore = false,
  className = 'py-20',
}: ForcesExplorerProps) {
  const [activeForceId, setActiveForceId] = useState<string | null>(null)
  const [activeSubForceName, setActiveSubForceName] = useState<string | null>(null)

  const visibleForces = useMemo(
    () => (typeof limit === 'number' ? forceCards.slice(0, limit) : forceCards),
    [limit],
  )

  const activeForce = useMemo(
    () => forceCards.find((card) => card.id === activeForceId) ?? null,
    [activeForceId],
  )
  const activeSubForce = useMemo(
    () => activeForce?.files.find((file) => file.name === activeSubForceName) ?? null,
    [activeForce, activeSubForceName],
  )

  return (
    <section id={sectionId} className={className}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="mt-12 grid gap-16 md:grid-cols-2 xl:grid-cols-3">
          {visibleForces.map((force, index) => (
            <ForceFolderCard
              key={force.id}
              force={force}
              index={index}
              onOpen={() => setActiveForceId(force.id)}
            />
          ))}
        </div>

        {showExploreMore ? (
          <div className="mt-12 flex justify-center">
            <Button to="/forces" variant="secondary">
              EXPLORE MORE DEFENCE FORCES
            </Button>
          </div>
        ) : null}
      </Container>

      {activeForce ? (
        <ForceDetailsModal
          force={activeForce}
          activeSubForceName={activeSubForceName}
          onClose={() => {
            setActiveForceId(null)
            setActiveSubForceName(null)
          }}
          onOpenSubForce={setActiveSubForceName}
          onCloseSubForce={() => setActiveSubForceName(null)}
          activeSubForce={activeSubForce}
        />
      ) : null}
    </section>
  )
}

function ForceFolderCard({
  force,
  index,
  onOpen,
}: {
  force: ForceCard
  index: number
  onOpen: () => void
}) {
  return (
    <article
      className="flex cursor-pointer flex-col items-center"
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen()
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${force.title} full details`}
    >
      <GlassFolder
        label={force.title}
        meta={force.subtitle}
        image={force.image}
        tone={force.tone ?? 'light'}
        action="none"
        appearDelay={index * 80}
        files={force.files}
        menu={[{ label: 'Explore Service' }, { label: 'View Timeline' }, { label: 'Share Card' }]}
        onFileSelect={() => undefined}
      />
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onOpen()
        }}
        className="mt-2 rounded border border-antiqueGold/30 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-antiqueGold hover:bg-antiqueGold/10"
      >
        VIEW DETAILS
      </button>
    </article>
  )
}

function ForceDetailsModal({
  force,
  activeSubForce,
  activeSubForceName,
  onClose,
  onOpenSubForce,
  onCloseSubForce,
}: {
  force: ForceCard
  activeSubForce: ForceCard['files'][number] | null
  activeSubForceName: string | null
  onClose: () => void
  onOpenSubForce: (name: string) => void
  onCloseSubForce: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 md:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`${force.title} details`}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded border border-antiqueGold/25 bg-bgSecondary p-6 md:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-xs tracking-[0.2em] text-antiqueGold">FORCE DETAILS</div>
            <h3 className="mt-2 font-serif text-3xl text-warmIvory">{force.title}</h3>
            <p className="mt-2 text-textSecondary">{force.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-antiqueGold/30 p-2 text-textSecondary hover:text-warmIvory"
            aria-label="Close force details"
          >
            <X size={16} />
          </button>
        </div>

        <img
          src={force.image}
          alt={`${force.title} cover`}
          className="mt-5 h-56 w-full rounded object-cover"
          loading="lazy"
        />

        <p className="mt-5 text-sm leading-relaxed text-textSecondary">
          {force.fullDescription ?? force.description ?? 'Detailed information will appear here.'}
        </p>

        <div className="mt-6">
          <div className="font-mono text-xs tracking-[0.16em] text-antiqueGold">COMPONENTS / FORCES</div>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {force.files.length ? (
              force.files.map((file) => (
                <button
                  type="button"
                  key={file.name}
                  onClick={() => onOpenSubForce(file.name)}
                  className="overflow-hidden rounded border border-antiqueGold/20 bg-surfaceElevated/40 text-left transition hover:border-antiqueGold/50"
                >
                  <div className="flex h-36 items-center justify-center overflow-hidden bg-bgPrimary/40 p-3">
                    {file.image ? (
                      <img src={file.image} alt={file.name} className="max-h-full max-w-full object-contain" loading="lazy" />
                    ) : (
                      <div className="text-xs text-textMuted">Logo/Image Pending</div>
                    )}
                  </div>
                  <div className="p-3">
                    <div className="text-sm font-medium text-warmIvory">{file.name}</div>
                    <div className="mt-1 text-xs leading-relaxed text-textSecondary">{file.meta}</div>
                    <div className="mt-2 text-[11px] font-mono tracking-[0.14em] text-antiqueGold">CLICK FOR FULL INFO</div>
                  </div>
                </button>
              ))
            ) : (
              <div className="rounded border border-antiqueGold/20 bg-surfaceElevated/35 p-4 text-sm text-textSecondary md:col-span-2">
                Detailed force components are not added yet for this service. Update its JSON in the content folder.
              </div>
            )}
          </div>
        </div>

        {force.sourceReferences?.length ? (
          <div className="mt-6">
            <div className="font-mono text-xs tracking-[0.16em] text-antiqueGold">SOURCES</div>
            <ul className="mt-3 space-y-3">
              {force.sourceReferences.map((source) => (
                <li key={source.url} className="rounded border border-antiqueGold/20 bg-surfaceElevated/35 p-3">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-warmIvory underline decoration-antiqueGold/40 underline-offset-4"
                  >
                    {source.title}
                  </a>
                  {source.type ? <div className="mt-1 text-xs text-textMuted">{source.type}</div> : null}
                  {source.supports ? <div className="mt-1 text-xs text-textSecondary">{source.supports}</div> : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {activeSubForce && activeSubForceName ? (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 p-4 md:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSubForce.name} full details`}
          onClick={onCloseSubForce}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-auto rounded border border-antiqueGold/30 bg-bgSecondary p-5 md:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-xs tracking-[0.16em] text-antiqueGold">FULL FORCE INFO</div>
                <h4 className="mt-1 text-xl font-semibold text-warmIvory">{activeSubForce.name}</h4>
                <p className="mt-1 text-sm text-textSecondary">{activeSubForce.meta}</p>
              </div>
              <button
                type="button"
                onClick={onCloseSubForce}
                className="rounded border border-antiqueGold/25 p-2 text-textSecondary hover:text-warmIvory"
                aria-label="Close full force details"
              >
                <X size={15} />
              </button>
            </div>

            {activeSubForce.image ? (
              <div className="mt-4 flex h-52 w-full items-center justify-center overflow-hidden rounded border border-antiqueGold/15 bg-bgPrimary/50 p-4">
                <img
                  src={activeSubForce.image}
                  alt={activeSubForce.name}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
            ) : null}

            <p className="mt-4 text-sm leading-relaxed text-textSecondary">
              {activeSubForce.description ?? activeSubForce.meta}
            </p>

            {activeSubForce.primaryFocus ? (
              <div className="mt-4 rounded border border-antiqueGold/20 bg-surfaceElevated/30 px-3 py-2 text-xs text-textMuted">
                <span className="text-antiqueGold">Primary Focus:</span> {activeSubForce.primaryFocus}
              </div>
            ) : null}

            <div className="mt-4 grid gap-2 md:grid-cols-2">
              {activeSubForce.established ? (
                <div className="rounded border border-antiqueGold/20 px-3 py-2 text-xs text-textSecondary">
                  <span className="text-antiqueGold">Established:</span> {activeSubForce.established}
                </div>
              ) : null}
              {activeSubForce.headquarters ? (
                <div className="rounded border border-antiqueGold/20 px-3 py-2 text-xs text-textSecondary">
                  <span className="text-antiqueGold">Headquarters:</span> {activeSubForce.headquarters}
                </div>
              ) : null}
              {activeSubForce.parentMinistry ? (
                <div className="rounded border border-antiqueGold/20 px-3 py-2 text-xs text-textSecondary md:col-span-2">
                  <span className="text-antiqueGold">Parent Ministry:</span> {activeSubForce.parentMinistry}
                </div>
              ) : null}
              {activeSubForce.motto ? (
                <div className="rounded border border-antiqueGold/20 px-3 py-2 text-xs text-textSecondary md:col-span-2">
                  <span className="text-antiqueGold">Motto:</span> {activeSubForce.motto}
                </div>
              ) : null}
            </div>

            {activeSubForce.areasOfOperation?.length ? (
              <div className="mt-4">
                <div className="mb-2 text-[11px] font-mono tracking-[0.14em] text-antiqueGold">AREAS OF OPERATION</div>
                <div className="flex flex-wrap gap-2">
                  {activeSubForce.areasOfOperation.map((area) => (
                    <span
                      key={`${activeSubForce.name}-${area}`}
                      className="rounded border border-antiqueGold/20 px-2 py-1 text-[11px] text-textSecondary"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {activeSubForce.keyResponsibilities?.length ? (
              <div className="mt-4">
                <div className="mb-2 text-[11px] font-mono tracking-[0.14em] text-antiqueGold">KEY RESPONSIBILITIES</div>
                <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-textSecondary">
                  {activeSubForce.keyResponsibilities.map((item) => (
                    <li key={`${activeSubForce.name}-responsibility-${item}`}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {activeSubForce.capabilities?.length ? (
              <div className="mt-4">
                <div className="mb-2 text-[11px] font-mono tracking-[0.14em] text-antiqueGold">CAPABILITIES</div>
                <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-textSecondary">
                  {activeSubForce.capabilities.map((item) => (
                    <li key={`${activeSubForce.name}-capability-${item}`}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {activeSubForce.notableOperationalContexts?.length ? (
              <div className="mt-4">
                <div className="mb-2 text-[11px] font-mono tracking-[0.14em] text-antiqueGold">NOTABLE OPERATIONAL CONTEXTS</div>
                <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-textSecondary">
                  {activeSubForce.notableOperationalContexts.map((item) => (
                    <li key={`${activeSubForce.name}-context-${item}`}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {activeSubForce.officialSocialOrPublicInfo ? (
              <p className="mt-4 text-xs leading-relaxed text-textMuted">{activeSubForce.officialSocialOrPublicInfo}</p>
            ) : null}

            {activeSubForce.officialWebsite ? (
              <a
                href={activeSubForce.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block text-xs font-mono tracking-[0.14em] text-antiqueGold underline decoration-antiqueGold/40 underline-offset-4"
              >
                VISIT OFFICIAL WEBSITE
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
