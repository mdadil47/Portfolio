import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, ExternalLink } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { useMemo } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduceMotion = useReducedMotion()
  const initial = useMemo(() => (reduceMotion ? false : { opacity: 0, y: 20 }), [reduceMotion])

  const transition = (delay: number) => ({
    duration: 0.5,
    delay,
    ease: EASE,
  })

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden">
      {/* Technical background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
        <div className="absolute top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[110px]" />
        <div className="absolute bottom-10 right-[8%] h-56 w-56 rounded-full bg-accent/6 blur-[90px]" />
        <motion.div
          className="absolute top-32 right-[12%] hidden h-24 w-24 rounded-xl border border-border/70 lg:block"
          animate={reduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, 2, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-24 left-[10%] hidden h-16 w-16 rounded-full border border-border/70 lg:block"
          animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className="absolute top-1/4 right-[28%] hidden font-mono text-[10px] text-muted/50 lg:block">
          {'{ }'}
        </span>
        <span className="absolute bottom-1/3 left-[22%] hidden font-mono text-[10px] text-muted/40 lg:block">
          &lt;/&gt;
        </span>
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pt-24 pb-16 sm:px-6">
        <motion.p
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.05)}
          className="flex items-center gap-2 font-mono text-xs text-muted sm:text-sm"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {portfolio.status}
        </motion.p>

        <motion.h1
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.12)}
          className="mt-6 text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl lg:text-8xl"
        >
          Hi, I&apos;m
          <br />
          <span className="bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">
            {portfolio.personal.name}
          </span>
        </motion.h1>

        <motion.p
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.2)}
          className="mt-6 font-mono text-sm text-muted sm:text-base"
        >
          {portfolio.personal.title}
        </motion.p>

        <motion.p
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.28)}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {portfolio.personal.tagline}
        </motion.p>

        <motion.div
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.36)}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#projects')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
            }}
            className="group inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white shadow-soft transition-all duration-200 hover:shadow-lift hover:brightness-110"
          >
            View My Projects
            <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
          <a
            href={portfolio.personal.resume}
            download="MD-Adil-Resume.pdf"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-medium text-foreground transition-all duration-200 hover:border-accent/40 hover:text-accent"
          >
            Download Resume
            <Download className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.44)}
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {[
            { href: portfolio.personal.github, label: 'GitHub', icon: <GitHubIcon className="h-4 w-4" />, external: true },
            { href: portfolio.personal.linkedin, label: 'LinkedIn', icon: <LinkedInIcon className="h-4 w-4" />, external: true },
            { href: `mailto:${portfolio.personal.email}`, label: 'Email', icon: <ExternalLink className="h-4 w-4" />, external: false },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm text-muted transition-all duration-200 hover:border-accent/40 hover:text-accent"
            >
              {item.icon}
              {item.label}
              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100" aria-hidden="true" />
            </a>
          ))}
        </motion.div>

        <motion.p
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.5)}
          className="mt-16 flex items-center gap-2 font-mono text-[11px] text-muted/60"
        >
          <span aria-hidden="true">📍</span> {portfolio.personal.location}
        </motion.p>
      </div>
    </section>
  )
}