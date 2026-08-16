import { Award } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      <SectionHeading eyebrow="credentials" title="Certifications" id="certifications-heading" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.certifications.map((cert, index) => (
          <Reveal key={cert.title} delay={(index % 3) * 0.06}>
            <div className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-soft">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-muted">{cert.date}</span>
              </div>
              <h3 className="mt-4 text-sm font-medium leading-snug text-foreground">{cert.title}</h3>
              <p className="mt-2 font-mono text-xs text-muted">{cert.issuer}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}