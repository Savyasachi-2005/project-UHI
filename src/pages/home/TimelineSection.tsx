import { useState } from 'react'
import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'
import Timeline from '../../components/timeline/Timeline'
import { timelineEvents } from '../../data/mock/mockData'

export default function TimelineSection() {
  const [era, setEra] = useState('all')

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="THE PASSAGE OF TIME"
          title="DECADES OF SERVICE. GENERATIONS OF COURAGE."
          subtitle="Select an era to explore documented milestones and the stories connected to each period."
        />
        <div className="mt-10">
          <Timeline events={timelineEvents} selectedEra={era} onEraChange={setEra} />
        </div>
      </Container>
    </section>
  )
}

