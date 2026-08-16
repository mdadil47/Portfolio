import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  subtitle?: string
  id?: string
}

export function SectionHeading({ eyebrow, title, subtitle, id }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12">
      <div className="max-w-2xl">
        <p className="font-mono text-xs tracking-widest text-accent uppercase mb-3">
          <span className="mr-2" aria-hidden="true">
            //
          </span>
          {eyebrow}
        </p>
        <h2 id={id} className="text-3xl sm:text-4xl font-semibold tracking-tight">
          {title}
        </h2>
        {subtitle ? <p className="mt-4 text-base text-muted leading-relaxed">{subtitle}</p> : null}
      </div>
    </Reveal>
  )
}