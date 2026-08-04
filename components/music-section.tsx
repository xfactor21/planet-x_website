import { SectionHeading } from '@/components/section-heading'
import { XMark } from '@/components/x-mark'

export function MusicSection() {
  return (
    <section id="xfactor-music" className="border-b border-border">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Out on every platform"
          title="xFactor Music"
          description="Late-night electronic records written in the same room as the code. Stream anywhere you already listen."
        />

        <div className="mt-12 border border-border bg-background">
          <div className="flex flex-col items-start gap-4 p-8 md:p-12">
            <XMark className="size-6 text-primary" />
            <h3 className="text-2xl font-bold tracking-tight text-balance uppercase md:text-3xl">
              New tracks landing soon
            </h3>
            <p className="max-w-md leading-relaxed text-muted-foreground">
              Real releases will show up here with title, artist, year,
              duration and links to every platform.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
