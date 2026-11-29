import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  subtitle?: ReactNode
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center' : 'text-left'

  return (
    <div className={alignment}>
      {eyebrow ? <div className="font-mono text-xs tracking-[0.28em] text-antiqueGold/90">{eyebrow}</div> : null}
      <h2 className="mt-3 font-serif text-3xl leading-tight text-warmIvory md:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-4 max-w-3xl text-textSecondary md:text-lg">{subtitle}</p> : null}
    </div>
  )
}

