import { apiRepository, type ArchiveRepository } from './api/repositories'
import { heroes, regionIndex, services, timelineEvents } from './mock/mockData'
import type { Hero } from './models'

const useMock = (import.meta.env.VITE_USE_MOCK ?? 'true') === 'true'

const mockRepository: ArchiveRepository = {
  getServices: async () => services,
  getHeroes: async () => heroes,
  getHeroBySlug: async (slug: string): Promise<Hero | undefined> => heroes.find((hero) => hero.slug === slug),
  getTimelineEvents: async () => timelineEvents,
  getRegionIndex: async () => regionIndex,
}

export const archiveRepository: ArchiveRepository = useMock ? mockRepository : apiRepository

