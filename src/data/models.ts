export type ServiceId =
  | 'indian-army'
  | 'indian-navy'
  | 'indian-air-force'
  | 'indian-coast-guard'
  | 'capf'
  | 'other'

export type StoryCategory = 'gallantry' | 'leadership' | 'humanitarian' | 'service'

export type HistoricalSource = {
  title: string
  url: string
  publisher: string
  sourceType: 'official' | 'independent' | 'archive'
  verifiedOn: string
}

export type MediaAsset = {
  id: string
  kind: 'image' | 'placeholder'
  src?: string
  alt: string
  credit?: string
  license?: string
}

export type Award = {
  name: string
  category: 'wartime' | 'peacetime' | 'service'
  citationUrl?: string
}

export type Operation = {
  id: string
  name: string
  yearStart: number
  yearEnd?: number
}

export type Service = {
  id: ServiceId
  name: string
  strapline: string
  description: string
}

export type StorySection = {
  id: string
  heading: string
  content: string
  sources: HistoricalSource[]
}

export type Hero = {
  id: string
  slug: string
  fullName: string
  rank: string
  serviceId: ServiceId
  unit?: string
  state?: string
  operationIds: string[]
  historicalPeriod: string
  award?: Award
  years?: { born?: number; died?: number; actionYear?: number }
  intro: string
  featuredMedia: MediaAsset
  storySections: StorySection[]
  tags: string[]
  storyCategory: StoryCategory
}

export type TimelineEvent = {
  id: string
  eraLabel: string
  yearStart: number
  yearEnd?: number
  title: string
  summary: string
  context?: string
  theatre?: string
  serviceIds?: ServiceId[]
  highlights?: string[]
  relatedHeroSlugs: string[]
  sources: HistoricalSource[]
}

export type RegionStoryIndex = {
  state: string
  district?: string
  heroSlugs: string[]
}

