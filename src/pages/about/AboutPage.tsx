import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'

export default function AboutPage() {
  return (
    <section className="relative py-16">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(11,13,14,0.76), rgba(11,13,14,0.88)), url('https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <Container>
        <div className="relative rounded border border-antiqueGold/20 bg-bgSecondary/65 p-8 md:p-12">
          <SectionHeading
            eyebrow="ABOUT THE ARCHIVE"
            title="Preserve the history. Honour the service. Remember the people."
            subtitle="This archive is a non-official memorial project focused on historically documented public records, cross-verification, and respectful storytelling."
          />
          <p className="mt-6 max-w-3xl text-sm text-textMuted">
            No official government affiliation is claimed. Every timeline and profile entry is intended to remain traceable to
            documented sources.
          </p>
        </div>
      </Container>
    </section>
  )
}

