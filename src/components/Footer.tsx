import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-mono text-sm font-semibold tracking-widest text-foreground">MD ADIL</p>
            <p className="mt-2 text-sm text-muted">
              © {year} MD Adil · Built with React &amp; Tailwind CSS
            </p>
          </div>

          <nav aria-label="Social links" className="flex items-center gap-2">
            <a
              href={portfolio.personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-all duration-200 hover:border-accent/40 hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={portfolio.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-all duration-200 hover:border-accent/40 hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${portfolio.personal.email}`}
              aria-label="Send an email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-all duration-200 hover:border-accent/40 hover:text-accent"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm text-muted transition-all duration-200 hover:border-accent/40 hover:text-accent"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}