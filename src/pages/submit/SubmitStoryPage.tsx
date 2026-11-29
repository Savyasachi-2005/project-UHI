import { useState } from 'react'
import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'
import { usePageMeta } from '../../lib/seo/usePageMeta'

export default function SubmitStoryPage() {
  const [submitted, setSubmitted] = useState(false)
  usePageMeta({
    title: 'Submit a Story | Unsung Heroes of India',
    description: 'Contribute documented stories for editorial review and historical verification.',
  })

  return (
    <section className="relative py-16">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(11,13,14,0.85), rgba(11,13,14,0.9)), url('https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <Container>
        <div className="relative">
          <SectionHeading
            eyebrow="SUBMIT A STORY"
            title="KNOW A STORY THAT DESERVES TO BE REMEMBERED?"
            subtitle="Every submission is reviewed and verified before publication. Please include references where possible."
          />
        </div>

        <form
          className="relative mt-10 grid gap-4 rounded border border-antiqueGold/20 bg-surfaceElevated/50 p-5 backdrop-blur-sm md:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault()
            setSubmitted(true)
          }}
        >
          <label className="flex flex-col gap-2 text-sm text-textSecondary">
            Your Name
            <input required className="rounded border border-antiqueGold/30 bg-bgPrimary px-3 py-2 text-warmIvory" />
          </label>
          <label className="flex flex-col gap-2 text-sm text-textSecondary">
            Contact Email
            <input type="email" required className="rounded border border-antiqueGold/30 bg-bgPrimary px-3 py-2 text-warmIvory" />
          </label>
          <label className="flex flex-col gap-2 text-sm text-textSecondary md:col-span-2">
            Hero Name / Service Details
            <input required className="rounded border border-antiqueGold/30 bg-bgPrimary px-3 py-2 text-warmIvory" />
          </label>
          <label className="flex flex-col gap-2 text-sm text-textSecondary md:col-span-2">
            Story / Context
            <textarea required rows={6} className="rounded border border-antiqueGold/30 bg-bgPrimary px-3 py-2 text-warmIvory" />
          </label>
          <label className="flex flex-col gap-2 text-sm text-textSecondary md:col-span-2">
            Reference URLs (optional)
            <input placeholder="https://..." className="rounded border border-antiqueGold/30 bg-bgPrimary px-3 py-2 text-warmIvory" />
          </label>
          <div className="md:col-span-2">
            <button type="submit" className="rounded border border-antiqueGold/60 px-4 py-2 font-mono text-xs tracking-[0.16em] text-warmIvory hover:bg-antiqueGold/10">
              SUBMIT FOR REVIEW
            </button>
          </div>
        </form>

        {submitted ? <p className="mt-4 text-sm text-antiqueGold">Submission captured for editorial review and verification.</p> : null}
      </Container>
    </section>
  )
}

