import { SectionHeading } from '@/components/section-heading'
import { XMark } from '@/components/x-mark'

export function UpcomingApps() {
  return (
    <section id="coming-soon" className="relative border-b border-border bg-card">
      <div aria-hidden="true" className="absolute inset-0 x-grid opacity-40" />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="In the lab / unreleased"
          title="Coming Soon"
          description="Apps in active development. Not downloadable yet — timelines land here as they firm up."
          accent="accent"
        />

        <div className="mt-12 border border-border bg-background">
          <div className="flex flex-col items-start gap-4 p-8 md:p-12">
            <XMark className="size-6 text-accent" />
            <h3 className="text-2xl font-bold tracking-tight text-balance uppercase md:text-3xl">
              Nothing to preview yet
            </h3>
            <p className="max-w-md leading-relaxed text-muted-foreground">
              More soon. In-development apps will show up here with a short
              description and a rough timeline.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
