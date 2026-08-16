import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../data/portfolio'
import { GitHubIcon } from './BrandIcons'

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project) => void
  variant?: 'featured' | 'compact'
}

function ProjectPreview({ project, featured }: { project: Project; featured: boolean }) {
  const [imageFailed, setImageFailed] = useState(false)

  if (project.image && !imageFailed) {
    return (
      <img
        src={project.image}
        alt={`${project.name} screenshot`}
        loading="lazy"
        decoding="async"
        onError={() => setImageFailed(true)}
        className="h-full w-full object-cover"
      />
    )
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-surface-2 via-surface to-background">
      <div className="absolute inset-0 bg-dots opacity-40" aria-hidden="true" />
      <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl" aria-hidden="true" />

      <div className="relative flex items-start justify-between p-4 sm:p-5">
        <div className="flex items-center gap-2 rounded-md border border-border bg-background/60 px-2.5 py-1.5 font-mono text-[10px] text-muted backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          preview
        </div>
        <span className="font-mono text-[10px] text-muted/60">{project.tier}</span>
      </div>

      <div className="relative px-5 pb-6 sm:px-6">
        <span
          className={`block select-none font-bold tracking-tight text-border ${
            featured ? 'text-7xl sm:text-8xl' : 'text-5xl sm:text-6xl'
          }`}
          aria-hidden="true"
        >
          {project.name.slice(0, 1)}
        </span>
        <p className="mt-2 font-mono text-[11px] text-muted">
          {project.category}
          <span className="ml-2 text-muted/50">
            · add {`${import.meta.env.BASE_URL}assets/projects/${project.id}.png`}
          </span>
        </p>
      </div>
    </div>
  )
}

export function ProjectCard({ project, onOpen, variant = 'compact' }: ProjectCardProps) {
  const featured = variant === 'featured'

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift ${
        featured ? '' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="block w-full text-left focus-visible:z-10"
        aria-label={`View details for ${project.name}`}
      >
        <div className={`${featured ? 'aspect-[16/9]' : 'aspect-[16/10]'} overflow-hidden border-b border-border`}>
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
            <ProjectPreview project={project} featured={featured} />
          </div>
        </div>

        <div className={`${featured ? 'p-6 sm:p-7' : 'p-5'}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className={`${featured ? 'text-xl sm:text-2xl' : 'text-base'} font-semibold tracking-tight`}>
                {project.name}
              </h3>
              <p className={`${featured ? 'mt-1' : 'mt-0.5'} font-mono text-xs text-accent`}>{project.category}</p>
            </div>
            <span
              className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-200 group-hover:border-accent/40 group-hover:text-accent"
              aria-hidden="true"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>

          <p
            className={`${featured ? 'mt-3 text-sm leading-relaxed text-muted' : 'mt-2 text-sm leading-relaxed text-muted'}`}
          >
            {project.description}
          </p>

          <div className={`mt-4 flex flex-wrap gap-1.5 ${featured ? '' : 'hidden sm:flex'}`}>
            {project.technologies.slice(0, featured ? 6 : 3).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > (featured ? 6 : 3) && (
              <span className="rounded-md border border-border px-2 py-1 font-mono text-[11px] text-muted/60">
                +{project.technologies.length - (featured ? 6 : 3)}
              </span>
            )}
          </div>
        </div>
      </button>

      <div className={`${featured ? 'px-6 pb-6 sm:px-7' : 'px-5 pb-5'} mt-auto flex flex-wrap items-center gap-2.5`}>
        <a
          href={project.repository}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 text-foreground transition-all duration-200 hover:border-accent/40 hover:text-accent ${
            featured ? 'h-10 px-4 text-sm font-medium' : 'h-8 px-3 text-xs font-medium'
          }`}
        >
          <GitHubIcon className={featured ? 'h-4 w-4' : 'h-3.5 w-3.5'} aria-hidden="true" />
          GitHub
        </a>
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-lg text-foreground transition-all duration-200 hover:text-accent ${
              featured ? 'h-10 px-4 text-sm font-medium' : 'h-8 px-3 text-xs font-medium'
            }`}
          >
            Live Demo
            <ArrowUpRight className={featured ? 'h-4 w-4' : 'h-3.5 w-3.5'} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  )
}