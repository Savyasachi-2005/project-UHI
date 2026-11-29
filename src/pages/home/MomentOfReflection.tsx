import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'

export default function MomentOfReflection() {
  return (
    <section className="relative border-b border-antiqueGold/20 py-20">
      <div
        className="absolute inset-0 bg-cover opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18,21,22,0.85), rgba(18,21,22,0.9)), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO-zdXt5L_-EsxpMdtM3m8Q_tORJHc27eyICCb0PAqTbMOwE2Nlx3-fj7O&s=10')",
          backgroundPosition: 'center 22%',
        }}
      />
      <Container className="relative">
        <div className="rounded border border-antiqueGold/20 bg-bgSecondary/65 p-8 md:p-12">
          <SectionHeading
            eyebrow="A MOMENT OF REFLECTION"
            title="FREEDOM IS NEVER WITHOUT A STORY."
            subtitle="Behind every secure border, every rescued life and every moment of peace are individuals who accepted responsibilities most of us will never fully understand."
          />
        </div>
      </Container>
    </section>
  )
}

