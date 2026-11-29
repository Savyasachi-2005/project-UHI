import ForcesExplorer from '../../components/forces/ForcesExplorer'
import { usePageMeta } from '../../lib/seo/usePageMeta'

export default function ForcesPage() {
  usePageMeta({
    title: 'Defence Forces | Unsung Heroes of India',
    description: 'Explore Indian Army, Navy, Air Force, Coast Guard, CAPF and other defence contributors through interactive archival folders.',
  })

  return (
    <ForcesExplorer
      sectionId="defence-forces"
      eyebrow="DEFENCE FORCES ARCHIVE"
      title="EVERY SERVICE. EVERY GUARDIAN."
      subtitle="Browse all defence and national security services. Open a folder to explore units, roles and documented details."
      className="py-16"
    />
  )
}
