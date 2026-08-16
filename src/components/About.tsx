import { GraduationCap, MapPin } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function About() {
  const { personal } = portfolio

  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="about" title="About Me" id="about-heading" />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5">
          <p className="text-base leading-relaxed text-muted sm:text-lg">{portfolio.summary}</p>
          <ul className="space-y-3">
            {portfolio.aboutPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base text-foreground/90">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8">
            <h3 className="font-mono text-xs tracking-widest text-accent uppercase">Information</h3>
            <dl className="mt-6 space-y-6">
              <div>
                <dt className="flex items-center gap-2 text-sm font-medium text-muted">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" /> Education
                </dt>
                <dd className="mt-1.5 text-sm text-foreground">
                  B.Tech — Computer Science and Business Systems
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted">Institution</dt>
                <dd className="mt-1.5 text-sm text-foreground">{portfolio.education[0].institution}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-sm font-medium text-muted">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> Location
                </dt>
                <dd className="mt-1.5 text-sm text-foreground">{personal.location}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted">Current Focus</dt>
                <dd className="mt-1.5 text-sm text-foreground">
                  Software Development <span aria-hidden="true">•</span> Web Development{' '}
                  <span aria-hidden="true">•</span> AI
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}