import Button from '../../components/ui/Button'
import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'

export default function ContributeSection() {
  return (
    <section className="border-t border-antiqueGold/20 py-20">
      <Container>
        <SectionHeading
          eyebrow="CONTRIBUTE A STORY"
          title="KNOW A STORY THAT DESERVES TO BE REMEMBERED?"
          subtitle="Some of India’s most meaningful stories may exist only in family photographs, village memories and personal accounts. Help preserve them."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <div className="rounded border border-antiqueGold/20 bg-surfaceElevated/35 p-5">
            <p className="text-sm text-textSecondary">
              Share a hero, incident, or family story via the Google Form — or fork the GitHub repo to add profiles and
              improve the archive directly. Everything is reviewed before publication.
            </p>
          </div>
          <div className="md:justify-self-end">
            <Button to="/submit">SUBMIT A STORY</Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

