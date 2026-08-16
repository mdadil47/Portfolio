import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { portfolio } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Contact() {
  const { personal } = portfolio
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const message = String(data.get('message') || '')
    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setSent(true)
    window.setTimeout(() => setSent(false), 5000)
  }

  const links = [
    {
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: <Mail className="h-4 w-4" aria-hidden="true" />,
      external: false,
    },
    {
      label: 'Phone',
      value: personal.phone,
      href: `tel:${personal.phone}`,
      icon: <Phone className="h-4 w-4" aria-hidden="true" />,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: personal.linkedin.replace('https://', ''),
      href: personal.linkedin,
      icon: <LinkedInIcon className="h-4 w-4" aria-hidden="true" />,
      external: true,
    },
    {
      label: 'GitHub',
      value: personal.github.replace('https://', ''),
      href: personal.github,
      icon: <GitHubIcon className="h-4 w-4" aria-hidden="true" />,
      external: true,
    },
    {
      label: 'Location',
      value: personal.location,
      href: '',
      icon: <MapPin className="h-4 w-4" aria-hidden="true" />,
      external: false,
    },
  ]

  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="contact"
        title="Let's build something."
        subtitle="Have a project, opportunity or idea you'd like to discuss? Feel free to reach out."
        id="contact-heading"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="space-y-4">
            {links.map((link) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    {link.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">{link.label}</p>
                    <p className="truncate text-sm font-medium text-foreground">{link.value}</p>
                  </div>
                  {link.href ? (
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted/50" aria-hidden="true" />
                  ) : null}
                </>
              )

              const className =
                'flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-all duration-200'

              return link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className={`${className} hover:border-accent/30 hover:shadow-soft`}
                >
                  {content}
                </a>
              ) : (
                <div key={link.label} className={className}>
                  {content}
                </div>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8"
            aria-label="Contact form"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-muted">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="h-11 w-full rounded-lg border border-border bg-surface-2 px-4 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-accent/50"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-muted">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-lg border border-border bg-surface-2 px-4 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-accent/50"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-muted">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project or opportunity…"
                  className="w-full resize-none rounded-lg border border-border bg-surface-2 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors focus:border-accent/50"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white transition-all duration-200 hover:brightness-110 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Send Message
              </button>
              <p className="text-xs leading-relaxed text-muted" role="status" aria-live="polite">
                {sent ? 'Opening your email client…' : 'This form opens your email client — no data is stored or sent anywhere else.'}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}