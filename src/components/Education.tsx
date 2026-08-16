import { GraduationCap } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="education" title="Education" id="education-heading" />

      <ol className="relative space-y-8 border-l border-border pl-6 sm:pl-8">
        {portfolio.education.map((entry, index) => (
          <Reveal key={entry.degree} as="li" delay={index * 0.08} className="relative">
            <span
              className="absolute top-1 -left-[31px] flex h-4 w-4 items-center justify-center sm:-left-[39px]"
              aria-hidden="true"
            >
              <span className="h-2.5 w-2.5 rounded-full border-2 border-accent bg-background" />
            </span>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft transition-all duration-300 hover:border-accent/30 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="hidden h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent sm:flex">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{entry.degree}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {entry.institution}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
                  {entry.period}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {entry.detail ? (
                  <span className="rounded-md bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent">
                    {entry.detail}
                  </span>
                ) : null}
                {entry.result ? (
                  <span className="rounded-md bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent">
                    {entry.result}
                  </span>
                ) : null}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}