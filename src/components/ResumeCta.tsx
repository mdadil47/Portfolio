import { FileText } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function ResumeCta() {
  return (
    <section id="resume" aria-labelledby="resume-heading" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="resume" title="Want to know more?" id="resume-heading" />
      <Reveal>
        <div className="rounded-2xl border border-border bg-surface p-8 text-center sm:p-12">
          <p className="mx-auto max-w-md text-base text-muted sm:text-lg">
            Take a closer look at my experience, education, projects and technical skills.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={portfolio.personal.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface-2 px-5 text-sm font-medium text-foreground transition-all duration-200 hover:border-accent/40 hover:text-accent"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View Resume
            </a>
            <a
              href={portfolio.personal.resume}
              download="MD-Adil-Resume.pdf"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
          <p className="mt-6 font-mono text-xs text-muted">
            {portfolio.personal.resume} · available on request
          </p>
        </div>
      </Reveal>
    </section>
  )
}