import { ArrowDownRight, Play } from 'lucide-react'
import { XField, XMark } from '@/components/x-mark'

const stats = [
  { value: '04', label: 'Apps shipped' },
  { value: '180K', label: 'Downloads' },
  { value: '03', label: 'Records out' },
  { value: '∞', label: 'Late nights' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 x-grid opacity-60" aria-hidden="true" />
      <XField />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 hidden select-none text-[26rem] leading-none font-bold text-stroke-primary opacity-30 md:block"
      >
        X
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-32">
        <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.28em] text-accent uppercase">
          <XMark className="size-3" />
          Independent dev studio / est. 2019
        </div>

        <h1 className="mt-8 text-5xl leading-[0.92] font-bold tracking-tight text-balance uppercase sm:text-7xl md:text-8xl">
          We build apps
          <br />
          that don&apos;t
          <br />
          <span className="text-primary">ask permission.</span>
        </h1>

        <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground">
          Planet-X Development ships small, sharp software — and loud records to
          go with it. Everything below is downloadable, streamable, or coming for
          you soon.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#released"
            className="group inline-flex items-center justify-center gap-2 bg-primary px-6 py-4 font-mono text-xs font-bold tracking-[0.18em] text-primary-foreground uppercase transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Download apps
            <ArrowDownRight
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href="#music"
            className="group inline-flex items-center justify-center gap-2 border border-accent px-6 py-4 font-mono text-xs font-bold tracking-[0.18em] text-accent uppercase transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Play className="size-4" aria-hidden="true" />
            Stream the music
          </a>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background p-5">
              <dt className="font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                {stat.label}
              </dt>
              <dd className="mt-2 text-3xl font-bold tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
