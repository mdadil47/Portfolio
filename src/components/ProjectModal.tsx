import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../data/portfolio'
import { GitHubIcon } from './BrandIcons'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!project) return

    const previouslyFocused = document.activeElement as HTMLElement
    dialogRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      previouslyFocused?.focus()
    }
  }, [project, onClose])

  if (!project) return null

  const sections: { title: string; body?: React.ReactNode }[] = []

  if (project.problem) sections.push({ title: 'Problem', body: project.problem })
  if (project.solution) sections.push({ title: 'Solution', body: project.solution })
  if (project.highlights?.length) {
    sections.push({
      title: 'Key Features',
      body: (
        <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {project.highlights.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      ),
    })
  }
  if (project.technologies.length) {
    sections.push({
      title: 'Technology Stack',
      body: (
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      ),
    })
  }
  if (project.architecture?.length) {
    sections.push({
      title: 'Architecture',
      body: (
        <ul className="space-y-2.5">
          {project.architecture.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      ),
    })
  }
  if (project.implementation?.length) {
    sections.push({
      title: 'Technical Implementation',
      body: (
        <ul className="space-y-2.5">
          {project.implementation.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      ),
    })
  }
  if (project.deployment) sections.push({ title: 'Deployment', body: project.deployment })
  if (project.lessons?.length) {
    sections.push({
      title: 'What I Learned',
      body: (
        <ul className="space-y-2.5">
          {project.lessons.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      ),
    })
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        role="presentation"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" aria-hidden="true" />

        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          tabIndex={-1}
          initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => event.stopPropagation()}
          className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-border bg-background shadow-lift outline-none sm:rounded-2xl"
        >
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-background/90 px-6 py-5 backdrop-blur-md sm:px-8">
            <div>
              <h3 id="project-modal-title" className="text-xl font-semibold tracking-tight sm:text-2xl">
                {project.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-accent">{project.category}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-8 px-6 py-7 sm:px-8">
            <div>
              <h4 className="font-mono text-xs tracking-widest text-accent uppercase">Project Overview</h4>
              <p className="mt-3 text-base leading-relaxed text-muted">{project.description}</p>
            </div>

            {sections.map((section) => (
              <div key={section.title}>
                <h4 className="font-mono text-xs tracking-widest text-accent uppercase">{section.title}</h4>
                <div className="mt-3 text-base leading-relaxed text-muted">{section.body}</div>
              </div>
            ))}

            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
              <a
                href={project.repository}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                View on GitHub
              </a>
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-medium text-foreground transition-all duration-200 hover:border-accent/40 hover:text-accent"
                >
                  Live Demo
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}