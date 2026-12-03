import { useState } from 'react'
import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'
import Timeline from '../../components/timeline/Timeline'
import Button from '../../components/ui/Button'
import { heroes, services, timelineEvents } from '../../data/mock/mockData'

export default function TimelineSection() {
  const [era, setEra] = useState('all')

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="THE PASSAGE OF TIME"
          title="DECADES OF SERVICE. GENERATIONS OF COURAGE."
          subtitle="Select an era or open a milestone to explore documented operations and the heroes connected to each period."
        />
        <div className="mt-10">
          <Timeline
            events={timelineEvents}
            heroes={heroes}
            services={services}
            selectedEra={era}
            onEraChange={setEra}
            defaultExpandFirst={false}
            maxItemsWhenAll={5}
          />
        </div>
        <div className="mt-10 flex justify-center">
          <Button to="/timeline" variant="secondary">
            OPEN FULL INTERACTIVE TIMELINE ({timelineEvents.length} MILESTONES)
          </Button>
        </div>
      </Container>
    </section>
  )
}
