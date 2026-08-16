import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import type { Project } from '../data/portfolio'
import { portfolio } from '../data/portfolio'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

function matchesFilter(project: Project, filter: string): boolean {
  if (filter === 'All') return true
  if (filter === 'Featured') return project.featured
  const haystack = [...project.tags, ...project.technologies].map((value) => value.toLowerCase())
  return haystack.includes(filter.toLowerCase())
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const reduceMotion = useReducedMotion()

  const featured = portfolio.projects.filter((project) => project.tier === 'featured')
  const others = portfolio.projects.filter((project) => project.tier !== 'featured')

  const filteredFeatured = featured.filter((project) => matchesFilter(project, activeFilter))
  const filteredOthers = others.filter((project) => matchesFilter(project, activeFilter))

  return (
    <section id="projects" aria-labelledby="projects-heading" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="work"
        title="Featured Projects"
        subtitle="A selection of applications I've designed and developed."
        id="projects-heading"
      />

      <Reveal className="mb-10">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {portfolio.projectFilters.map((filter) => {
            const isActive = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`relative rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors duration-200 ${
                  isActive
                    ? 'border-accent/40 text-foreground'
                    : 'border-border bg-surface text-muted hover:border-accent/30 hover:text-foreground'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-active"
                    className="absolute inset-0 rounded-lg bg-accent-soft"
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  />
                )}
                <span className="relative">{filter}</span>
              </button>
            )
          })}
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredFeatured.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <ProjectCard project={project} onOpen={setSelected} variant="featured" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {others.length > 0 && filteredOthers.length > 0 && (
        <>
          <Reveal className="mt-20 mb-8">
            <h3 className="font-mono text-sm tracking-widest text-accent uppercase">More Projects</h3>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredOthers.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  <ProjectCard project={project} onOpen={setSelected} variant="compact" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}