import { ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { GitHubIcon } from './BrandIcons'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function GitHubSection() {
  const { github } = portfolio

  return (
    <section id="github" aria-labelledby="github-heading" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="open source" title={github.heading} subtitle={github.description} id="github-heading" />

      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-soft sm:p-12">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          </div>

          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white">
                  <GitHubIcon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-mono text-sm text-foreground sm:text-base">{github.profile.replace('https://', '')}</h3>
                  <p className="font-mono text-xs text-muted">@mdadil47</p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                All public repositories are live on GitHub — from foundational C programs to full-stack, AI, mobile, and
                real-time applications.
              </p>
            </div>

            <a
              href={github.profile}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-medium text-white shadow-soft transition-all duration-200 hover:shadow-lift hover:brightness-110"
            >
              View All GitHub Projects
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}