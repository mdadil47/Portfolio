import { HandHeart } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Volunteering() {
  const volunteer = portfolio.volunteering[0]

  return (
    <section
      id="volunteering"
      aria-labelledby="volunteering-heading"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      <SectionHeading eyebrow="experience" title="Volunteering & Leadership" id="volunteering-heading" />

      <Reveal>
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <HandHeart className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{volunteer.role}</h3>
                <p className="mt-1 text-sm text-muted">{volunteer.organization}</p>
              </div>
            </div>
            <span className="rounded-md border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
              {volunteer.period}
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">{volunteer.description}</p>
        </div>
      </Reveal>
    </section>
  )
}