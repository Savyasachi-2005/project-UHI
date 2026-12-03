import { ExternalLink, FileText, FolderGit2, GitFork, Shield, Sparkles } from 'lucide-react'
import Container from '../../components/layout/Container'
import SectionHeading from '../../components/layout/SectionHeading'
import ExternalLinkButton from '../../components/ui/ExternalLinkButton'
import {
  GITHUB_CONTENT_PATH,
  GITHUB_REPO_URL,
  GOOGLE_FORM_EMBED_URL,
  GOOGLE_FORM_URL,
} from '../../config/submitForm'
import { usePageMeta } from '../../lib/seo/usePageMeta'

const contributionTypes = [
  {
    icon: Shield,
    title: 'A Hero Profile',
    body: 'Name, force/unit, rank, years of service, citation or gallantry award, and a short verified biography.',
  },
  {
    icon: Sparkles,
    title: 'An Incident or Operation',
    body: 'What happened, when and where, who was involved, outcome, and any official or published references.',
  },
  {
    icon: FileText,
    title: 'A Personal / Family Story',
    body: 'A lesser-known account from family, regiment, or local memory — with context, dates, and sources if you have them.',
  },
]

const prepareChecklist = [
  'Full name of the person (and preferred spelling)',
  'Force / service / unit if known (Army, Navy, Air Force, Coast Guard, Police, civilian, etc.)',
  'Approximate dates, place, and conflict or context',
  'What you want remembered — bravery, sacrifice, quiet service, or an overlooked incident',
  'Links, books, news clippings, gazette notifications, or photos you can share',
  'Your name and a contact email so editors can follow up for verification',
]

const githubSteps = [
  {
    title: 'Open the repository',
    body: 'Visit the project on GitHub, then click Fork (top-right) to create your own copy.',
  },
  {
    title: 'Add or improve content',
    body: 'Hero profiles live under content/heroes as JSON. Service pages live under content/services. Match existing file shape and tone.',
  },
  {
    title: 'Open a pull request',
    body: 'Describe what you added or fixed, list sources, and note any sensitive details for reviewers.',
  },
  {
    title: 'Or open an issue',
    body: 'Suggest a name, report an error, or request a profile without writing code — maintainers can take it from there.',
  },
]

export default function SubmitStoryPage() {
  usePageMeta({
    title: 'Submit a Story | Unsung Heroes of India',
    description:
      'Contribute a hero profile, incident, or personal story via Google Form, or fork the GitHub repo to improve the archive.',
  })

  return (
    <section className="relative py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(11,13,14,0.85), rgba(11,13,14,0.9)), url('https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1800&q=80')",
        }}
      />

      <Container className="relative z-10">
        <div>
          <SectionHeading
            eyebrow="CONTRIBUTE"
            title="KNOW A STORY THAT DESERVES TO BE REMEMBERED?"
            subtitle="Share through the Google Form, or fork the project on GitHub to add heroes, fix details, and grow the archive directly."
          />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {contributionTypes.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-antiqueGold/20 bg-surfaceElevated/45 p-5 backdrop-blur-sm"
              >
                <Icon className="text-antiqueGold" size={20} strokeWidth={1.75} aria-hidden />
                <h3 className="mt-3 font-serif text-xl text-warmIvory">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-textSecondary">{item.body}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-antiqueGold/25 bg-surfaceElevated/55 p-6 backdrop-blur-sm">
            <p className="font-mono text-[11px] tracking-[0.18em] text-antiqueGold">PATH 1 · STORY FORM</p>
            <h3 className="mt-2 font-serif text-2xl text-warmIvory">Submit via Google Form</h3>
            <p className="mt-3 text-sm leading-relaxed text-textSecondary">
              Best if you have a family story, oral history, or incident details and prefer a simple questionnaire. No
              coding required.
            </p>

            <ul className="mt-5 space-y-3">
              {prepareChecklist.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-warmIvory/90">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-antiqueGold" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <ExternalLinkButton href={GOOGLE_FORM_URL} className="mt-6">
              OPEN GOOGLE FORM
              <ExternalLink size={14} aria-hidden />
            </ExternalLinkButton>
            <p className="mt-3 break-all text-[11px] text-textMuted">
              Direct link:{' '}
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-antiqueGold underline underline-offset-2"
              >
                {GOOGLE_FORM_URL}
              </a>
            </p>
          </div>

          <div className="rounded-2xl border border-antiqueGold/25 bg-bgSecondary/75 p-6 backdrop-blur-sm">
            <p className="font-mono text-[11px] tracking-[0.18em] text-antiqueGold">PATH 2 · GITHUB</p>
            <h3 className="mt-2 font-serif text-2xl text-warmIvory">Fork & contribute on GitHub</h3>
            <p className="mt-3 text-sm leading-relaxed text-textSecondary">
              Best if you can add structured hero JSON, improve copy, fix sources, or help with the site itself. Open the
              repo, click <span className="text-warmIvory">Fork</span> on GitHub, make your changes, and open a pull
              request.
            </p>

            <ol className="mt-5 space-y-4">
              {githubSteps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-antiqueGold/40 font-mono text-[10px] text-antiqueGold">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-warmIvory">{step.title}</p>
                    <p className="mt-1 text-sm text-textSecondary">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap gap-3">
              <ExternalLinkButton href={GITHUB_REPO_URL}>
                <FolderGit2 size={14} aria-hidden />
                VIEW REPOSITORY
              </ExternalLinkButton>
              <ExternalLinkButton href={`${GITHUB_REPO_URL}/fork`} variant="secondary">
                <GitFork size={14} aria-hidden />
                FORK REPO
              </ExternalLinkButton>
              <ExternalLinkButton href={`${GITHUB_REPO_URL}/issues/new`} variant="secondary">
                OPEN AN ISSUE
                <ExternalLink size={14} aria-hidden />
              </ExternalLinkButton>
            </div>

            <p className="mt-3 break-all text-[11px] text-textMuted">
              Direct links:{' '}
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-antiqueGold underline underline-offset-2"
              >
                Repository
              </a>
              {' · '}
              <a
                href={`${GITHUB_REPO_URL}/issues/new`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-antiqueGold underline underline-offset-2"
              >
                New issue
              </a>
              {' · '}
              <a
                href={GITHUB_CONTENT_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="text-antiqueGold underline underline-offset-2"
              >
                /content
              </a>
            </p>

            <p className="mt-5 text-xs leading-relaxed text-textMuted">
              Browse existing hero files in{' '}
              <a
                href={GITHUB_CONTENT_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="text-antiqueGold underline decoration-antiqueGold/40 underline-offset-2 hover:text-warmIvory"
              >
                /content
              </a>{' '}
              before adding a new profile so names, fields, and sourcing stay consistent.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-antiqueGold/15 bg-bgPrimary/50 p-5 text-xs leading-relaxed text-textMuted">
          Independent memorial archive. Form submissions and pull requests are reviewed — they are not automatic
          publication. We may request sources, clarify facts, or decline material that cannot be responsibly verified. No
          official government affiliation or endorsement is implied.
        </div>

        {GOOGLE_FORM_EMBED_URL.trim() ? (
          <div className="mt-10 overflow-hidden rounded-2xl border border-antiqueGold/20 bg-bgPrimary/40">
            <iframe
              title="Contribution Google Form"
              src={GOOGLE_FORM_EMBED_URL}
              className="h-[1200px] w-full bg-transparent"
              loading="lazy"
            />
          </div>
        ) : null}
      </Container>
    </section>
  )
}
