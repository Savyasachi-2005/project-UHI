import type { Hero, HistoricalSource, ServiceId, StoryCategory } from '../models'

type ContentSource = {
  title: string
  url: string
  publisher?: string
  notes?: string
}

type ContentHero = {
  slug: string
  fullName: string
  rank: string
  serviceId: ServiceId
  unit?: string
  state?: string
  historicalPeriod: string
  award?: { name: string; citationUrl?: string }
  portraitImagePath?: string
  portraitImageAlt?: string
  portraitImageCredit?: string
  portraitImageLicense?: string
  intro: string
  storySections: Array<{
    id: string
    heading: string
    content: string
    sources?: ContentSource[]
  }>
  tags?: string[]
}

const heroModules = import.meta.glob('../../../content/heroes/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, ContentHero>

function mapSources(sources: ContentSource[] = []): HistoricalSource[] {
  return sources.map((source) => ({
    title: source.title,
    url: source.url,
    publisher: source.publisher ?? 'Documented source',
    sourceType: 'official' as const,
    verifiedOn: '2026-11-29',
  }))
}

function inferAwardCategory(awardName?: string): 'wartime' | 'peacetime' | 'service' {
  if (!awardName) return 'service'
  const lower = awardName.toLowerCase()
  if (lower.includes('param vir') || lower.includes('maha vir') || lower.includes('vir chakra')) {
    return 'wartime'
  }
  if (
    lower.includes('ashoka chakra') ||
    lower.includes('kirti chakra') ||
    lower.includes('shaurya chakra') ||
    lower.includes('tatrakshak')
  ) {
    return 'peacetime'
  }
  if (lower.includes('chief') || lower.includes('director general') || lower.includes('staff') || lower.includes('seva')) {
    return 'service'
  }
  return 'wartime'
}

function inferOperations(period: string, tags: string[]): string[] {
  const haystack = `${period} ${tags.join(' ')}`.toLowerCase()
  const ids: string[] = []
  if (/(1947|1948)/.test(haystack)) ids.push('op-1947-48')
  if (/1962|zoji|rezang/.test(haystack)) ids.push('op-1962')
  if (/1965|asal|khem|sialkot/.test(haystack)) ids.push('op-1965')
  if (/1971|khukri|gangasagar|srinagar|raja mohtam/.test(haystack) && !/1947/.test(period)) ids.push('op-1971')
  if (/1999|kargil|vijay|khalubar|flat top/.test(haystack)) ids.push('op-vijay')
  if (/1987|ipkf|sri lanka/.test(haystack)) ids.push('op-ipkf')
  if (/goa|1958|1961|1962/.test(haystack) && /katari|cns|naval staff|vikrant/.test(haystack)) {
    ids.push('op-goa')
  }
  return Array.from(new Set(ids))
}

function inferStoryCategory(hero: ContentHero): StoryCategory {
  const award = hero.award?.name?.toLowerCase() ?? ''
  const tags = hero.tags?.map((tag) => tag.toLowerCase()) ?? []
  if (tags.some((tag) => tag.includes('humanitarian') || tag.includes('rescue'))) {
    return 'humanitarian'
  }
  if (
    award.includes('chief') ||
    award.includes('director general') ||
    tags.some((tag) => tag.includes('leadership'))
  ) {
    return 'leadership'
  }
  return 'gallantry'
}

function toHero(content: ContentHero): Hero {
  const tags = content.tags ?? []
  const portrait = content.portraitImagePath?.trim()

  return {
    id: content.slug,
    slug: content.slug,
    fullName: content.fullName,
    rank: content.rank,
    serviceId: content.serviceId,
    unit: content.unit,
    state: content.state,
    operationIds: inferOperations(content.historicalPeriod, tags),
    historicalPeriod: content.historicalPeriod,
    award: content.award
      ? {
          name: content.award.name,
          category: inferAwardCategory(content.award.name),
          citationUrl: content.award.citationUrl,
        }
      : undefined,
    intro: content.intro,
    featuredMedia: {
      id: `${content.slug}-portrait`,
      kind: portrait ? 'image' : 'placeholder',
      src: portrait || undefined,
      alt: content.portraitImageAlt || `Portrait pending for ${content.rank} ${content.fullName}`,
      credit: content.portraitImageCredit || undefined,
      license: content.portraitImageLicense || undefined,
    },
    storySections: content.storySections.map((section) => ({
      id: section.id,
      heading: section.heading,
      content: section.content,
      sources: mapSources(section.sources),
    })),
    tags,
    storyCategory: inferStoryCategory(content),
  }
}

export const contentHeroes: Hero[] = Object.entries(heroModules)
  .filter(([path]) => !path.endsWith('hero.template.json'))
  .map(([, data]) => toHero(data))
  .sort((a, b) => a.fullName.localeCompare(b.fullName))
