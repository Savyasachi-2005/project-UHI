import type { FolderFile } from '../../components/ui/glass-folder-cards'
import indianArmyServiceData from '../../../content/services/indian-army/service.json'
import indianNavyServiceData from '../../../content/services/indian-navy/service.json'
import indianAirForceServiceData from '../../../content/services/indian-air-force/service.json'
import indianCoastGuardServiceData from '../../../content/services/indian-coast-guard/service.json'
import capfServiceData from '../../../content/services/capf/service.json'
import otherContributorsServiceData from '../../../content/services/other-contributors/service.json'

export type ForceSource = {
  title: string
  url: string
  type?: string
  supports?: string
  notes?: string
}

export type ForceDetailFile = FolderFile & {
  description?: string
  primaryFocus?: string
  areasOfOperation?: string[]
  officialWebsite?: string
  established?: string
  headquarters?: string
  parentMinistry?: string
  motto?: string
  keyResponsibilities?: string[]
  capabilities?: string[]
  notableOperationalContexts?: string[]
  officialSocialOrPublicInfo?: string
}

export type ForceCard = {
  id: string
  title: string
  subtitle: string
  image: string
  tone?: 'light' | 'dark'
  files: ForceDetailFile[]
  description?: string
  fullDescription?: string
  sourceReferences?: ForceSource[]
}

type ServiceJsonFile = {
  name: string
  meta?: string
  imagePath?: string
  description?: string
  primaryFocus?: string
  areasOfOperation?: string[]
  officialWebsite?: string
  established?: string
  headquarters?: string
  parentMinistry?: string
  motto?: string
  keyResponsibilities?: string[]
  capabilities?: string[]
  notableOperationalContexts?: string[]
  officialSocialOrPublicInfo?: string
}

type ServiceJson = {
  serviceId: string
  title: string
  subtitle: string
  description?: string
  coverImagePath?: string
  folderFiles?: ServiceJsonFile[]
  sourceReferences?: ForceSource[]
}

const serviceFallbacks: Record<string, { image: string; tone?: 'light' | 'dark'; subtitle: string; title: string }> = {
  'indian-army': {
    image: 'https://images.unsplash.com/photo-1582738412206-86a6c3f5f2b0?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Guardians of the land.',
    title: 'INDIAN ARMY',
  },
  'indian-navy': {
    image: 'https://images.unsplash.com/photo-1541417904950-b855846fe074?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Watchers of the seas.',
    title: 'INDIAN NAVY',
  },
  'indian-air-force': {
    image: 'https://images.unsplash.com/photo-1557787163-1635e2efb160?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Defenders of the skies.',
    title: 'INDIAN AIR FORCE',
    tone: 'dark',
  },
  'indian-coast-guard': {
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Protectors of our maritime frontiers.',
    title: 'INDIAN COAST GUARD',
  },
  capf: {
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Guardians of internal security and the borders.',
    title: 'CENTRAL ARMED POLICE FORCES',
  },
  other: {
    image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'The people behind the mission.',
    title: 'OTHER DEFENCE CONTRIBUTORS',
    tone: 'dark',
  },
}

const jsonServices = [
  indianArmyServiceData,
  indianNavyServiceData,
  indianAirForceServiceData,
  indianCoastGuardServiceData,
  capfServiceData,
  otherContributorsServiceData,
] as ServiceJson[]

export const forceCards: ForceCard[] = jsonServices.map((serviceJson) => {
  const fallback = serviceFallbacks[serviceJson.serviceId] ?? {
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Service details pending.',
    title: serviceJson.serviceId.toUpperCase(),
  }

  const mappedFiles =
    serviceJson.folderFiles
      ?.filter((file) => file.name?.trim().length)
      .map((file) => ({
        name: file.name,
        meta: file.meta,
        image: file.imagePath,
        description: file.description,
        primaryFocus: file.primaryFocus,
        areasOfOperation: file.areasOfOperation,
        officialWebsite: file.officialWebsite,
        established: file.established,
        headquarters: file.headquarters,
        parentMinistry: file.parentMinistry,
        motto: file.motto,
        keyResponsibilities: file.keyResponsibilities,
        capabilities: file.capabilities,
        notableOperationalContexts: file.notableOperationalContexts,
        officialSocialOrPublicInfo: file.officialSocialOrPublicInfo,
      })) ?? []

  return {
    id: serviceJson.serviceId,
    title: serviceJson.title || fallback.title,
    subtitle: serviceJson.subtitle || fallback.subtitle,
    image: serviceJson.coverImagePath || fallback.image,
    tone: fallback.tone,
    description: serviceJson.description,
    fullDescription: serviceJson.description,
    files: mappedFiles,
    sourceReferences: serviceJson.sourceReferences ?? [],
  }
})
