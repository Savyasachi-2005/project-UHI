import { contentHeroes } from '../content/loadHeroes'
import type { Operation, RegionStoryIndex, Service, TimelineEvent } from '../models'

const officialSource = (title: string, url: string, publisher = 'Government of India') => ({
  title,
  url,
  publisher,
  sourceType: 'official' as const,
  verifiedOn: '2026-11-29',
})

export const services: Service[] = [
  { id: 'indian-army', name: 'Indian Army', strapline: 'Guardians of the land.', description: 'Operational service across terrain and borders.' },
  { id: 'indian-navy', name: 'Indian Navy', strapline: 'Watchers of the seas.', description: 'Maritime security and strategic presence.' },
  { id: 'indian-air-force', name: 'Indian Air Force', strapline: 'Defenders of the skies.', description: 'Air defence, strike and support missions.' },
  { id: 'indian-coast-guard', name: 'Indian Coast Guard', strapline: 'Protectors of our maritime frontiers.', description: 'Coastal security and rescue response.' },
  { id: 'capf', name: 'Central Armed Police Forces', strapline: 'Guardians of internal security and the borders.', description: 'Border and internal security services.' },
  { id: 'other', name: 'Other Defence Contributors', strapline: 'The people behind the mission.', description: 'Medical, logistics and rescue support roles.' },
]

export const operations: Operation[] = [
  { id: 'op-1947-48', name: '1947-48 Indo-Pak War', yearStart: 1947, yearEnd: 1948 },
  { id: 'op-1962', name: '1962 Sino-Indian War', yearStart: 1962 },
  { id: 'op-1965', name: '1965 Indo-Pak War', yearStart: 1965 },
  { id: 'op-1971', name: '1971 Indo-Pak War', yearStart: 1971 },
  { id: 'op-goa', name: 'Liberation of Goa', yearStart: 1961 },
  { id: 'op-ipkf', name: 'IPKF Operations', yearStart: 1987 },
  { id: 'op-vijay', name: 'Operation Vijay', yearStart: 1999 },
]

export const heroes = contentHeroes

export const featuredHeroSlugs = [
  'somnath-sharma',
  'vikram-batra',
  'njs-sekhon',
  'mn-mulla',
]

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'timeline-1947',
    eraLabel: '1947-48',
    yearStart: 1947,
    yearEnd: 1948,
    title: 'Early Post-Independence Operations',
    summary: 'The newly independent nation faced immediate conflict in Jammu and Kashmir.',
    relatedHeroSlugs: ['somnath-sharma', 'jadunath-singh'],
    sources: [officialSource('National War Memorial – Param Yoddhas', 'https://nationalwarmemorial.gov.in/param-yoddhas')],
  },
  {
    id: 'timeline-1971',
    eraLabel: '1971',
    yearStart: 1971,
    title: '1971 War and Joint Operations',
    summary: 'Operations across land, air and sea shaped decisive outcomes on multiple fronts.',
    relatedHeroSlugs: ['njs-sekhon', 'albert-ekka', 'mn-mulla'],
    sources: [officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards')],
  },
  {
    id: 'timeline-1999',
    eraLabel: '1999',
    yearStart: 1999,
    title: 'Kargil War',
    summary: 'High-altitude combat in difficult terrain demanded extraordinary courage.',
    relatedHeroSlugs: ['vikram-batra', 'manoj-pandey', 'sanjay-kumar'],
    sources: [officialSource('Gallantry Awards Portal', 'https://gallantryawards.gov.in/awards')],
  },
]

export const regionIndex: RegionStoryIndex[] = [
  { state: 'Himachal Pradesh', heroSlugs: ['somnath-sharma', 'vikram-batra', 'sanjay-kumar'] },
  { state: 'Punjab', heroSlugs: ['njs-sekhon'] },
  { state: 'Uttar Pradesh', heroSlugs: ['abdul-hamid', 'manoj-pandey', 'jadunath-singh', 'mn-mulla'] },
  { state: 'Rajasthan', heroSlugs: ['shaitan-singh'] },
  { state: 'Maharashtra', heroSlugs: ['ab-tarapore', 'h-moolgavkar'] },
  { state: 'Jharkhand', heroSlugs: ['albert-ekka'] },
  { state: 'Tamil Nadu', heroSlugs: ['r-parameswaran', 'rd-katari'] },
]
