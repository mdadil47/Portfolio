import { Braces, Cpu, Database, GitBranch, Sparkles } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const CATEGORIES = [
  { key: 'programmingLanguages', label: 'Programming Languages', icon: Braces },
  { key: 'webTechnologies', label: 'Web Technologies', icon: Cpu },
  { key: 'tools', label: 'Tools', icon: GitBranch },
  { key: 'databases', label: 'Databases', icon: Database },
  { key: 'aiAnalytics', label: 'AI & Analytics', icon: Sparkles },
] as const

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="stack" title="Technical Skills" id="skills-heading" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {CATEGORIES.map((category, index) => {
          const Icon = category.icon
          const items = portfolio.skills[category.key]
          return (
            <Reveal key={category.key} delay={index * 0.06} className={index === 0 ? 'sm:col-span-2' : ''}>
              <div className="group h-full rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-mono text-sm font-medium text-foreground">{category.label}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted transition-colors duration-200 hover:border-accent/40 hover:text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.1} className="mt-10">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <h3 className="font-mono text-xs tracking-widest text-accent uppercase">Languages</h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {portfolio.languages.map((lang) => (
              <li key={lang.name} className="flex flex-col gap-1 rounded-xl border border-border bg-surface-2 p-4">
                <span className="text-sm font-medium text-foreground">{lang.name}</span>
                <span className="font-mono text-xs text-muted">{lang.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}