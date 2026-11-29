import Container from '../../components/layout/Container'

export default function TributeSection() {
  return (
    <section className="relative py-20">
      <div
        className="absolute inset-0 bg-cover opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(11,13,14,0.5), rgba(11,13,14,0.9)), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_EaBuHiBx_wxwe_iG7TEmKeGWKlE_fWm_YO1S1f70kCtz7fHWtbW21_E&s=10')",
          backgroundPosition: 'center 28%',
        }}
      />
      <Container className="relative">
        <div className="rounded border border-antiqueGold/20 bg-surfaceElevated/50 p-10 md:p-14">
          <h2 className="font-serif text-4xl leading-tight text-warmIvory">
            THE UNIFORM IS THEIRS.
            <br />
            THE PEACE IS OURS.
          </h2>
          <p className="mt-5 max-w-3xl text-textSecondary">
            Some returned home. Some never did. Some continue to serve, far from the people and places they protect. Their
            contribution deserves to be remembered with dignity.
          </p>
        </div>
      </Container>
    </section>
  )
}

