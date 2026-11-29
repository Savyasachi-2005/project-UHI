import { Suspense, lazy } from 'react'
import HeroSection from './HeroSection'
import MomentOfReflection from './MomentOfReflection'
import { usePageMeta } from '../../lib/seo/usePageMeta'

const ForcesPanels = lazy(() => import('./ForcesPanels'))
const FeaturedStories = lazy(() => import('./FeaturedStories'))
const TimelineSection = lazy(() => import('./TimelineSection'))
const TributeSection = lazy(() => import('./TributeSection'))
const ContributeSection = lazy(() => import('./ContributeSection'))

export default function HomePage() {
  usePageMeta({
    title: 'Unsung Heroes of India',
    description: 'A digital memorial and historical archive dedicated to service, sacrifice and documented stories.',
  })

  return (
    <>
      <HeroSection />
      <MomentOfReflection />
      <Suspense fallback={<div className="px-4 py-10 text-center text-sm text-textMuted">Loading sections...</div>}>
        <ForcesPanels />
        <FeaturedStories />
        <TimelineSection />
        <TributeSection />
        <ContributeSection />
      </Suspense>
    </>
  )
}

