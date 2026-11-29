import { useState } from 'react'
import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'
import Timeline from '../../components/timeline/Timeline'
import { timelineEvents } from '../../data/mock/mockData'

export default function TimelinePage() {
  const [selectedEra, setSelectedEra] = useState('all')

  return (
    <section className="py-16">
      <Container>
        <div className="rounded border border-antiqueGold/20 bg-bgSecondary/40 p-6 md:p-8">
          <SectionHeading
            eyebrow="TIMELINE"
            title="DECADES OF SERVICE. GENERATIONS OF COURAGE."
            subtitle="A documented chronology from 1947 to the present."
          />
        </div>
        <div className="mt-10">
          <Timeline events={timelineEvents} selectedEra={selectedEra} onEraChange={setSelectedEra} />
        </div>
      </Container>
    </section>
  )
}

