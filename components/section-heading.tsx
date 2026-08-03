import { XMark } from '@/components/x-mark'

export function SectionHeading({
  eyebrow,
  title,
  description,
  accent = 'primary',
}: {
  eyebrow: string
  title: string
  description?: string
  accent?: 'primary' | 'accent'
}) {
  const accentText = accent === 'primary' ? 'text-primary' : 'text-accent'

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <div
          className={`flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.28em] uppercase ${accentText}`}
        >
          <XMark className="size-3" />
          {eyebrow}
        </div>
        <h2 className="mt-4 text-4xl leading-none font-bold tracking-tight text-balance uppercase md:text-6xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}
