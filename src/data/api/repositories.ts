import type { Hero, RegionStoryIndex, Service, TimelineEvent } from '../models'
import { apiGet } from './apiClient'

export type ArchiveRepository = {
  getServices(): Promise<Service[]>
  getHeroes(): Promise<Hero[]>
  getHeroBySlug(slug: string): Promise<Hero | undefined>
  getTimelineEvents(): Promise<TimelineEvent[]>
  getRegionIndex(): Promise<RegionStoryIndex[]>
}

export const apiRepository: ArchiveRepository = {
  getServices: () => apiGet<Service[]>('/services'),
  getHeroes: () => apiGet<Hero[]>('/heroes'),
  getHeroBySlug: async (slug) => {
    const heroes = await apiGet<Hero[]>(`/heroes?slug=${slug}`)
    return heroes[0]
  },
  getTimelineEvents: () => apiGet<TimelineEvent[]>('/timeline-events'),
  getRegionIndex: () => apiGet<RegionStoryIndex[]>('/regions'),
}

