import { SectionHeading } from '@/components/section-heading'
import { XMark } from '@/components/x-mark'
import { upcomingApps } from '@/lib/data'

export function UpcomingApps() {
  const hasApps = upcomingApps.length > 0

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

        {hasApps ? (
          <div className="mt-12 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {upcomingApps.map((app) => (
              <article
                key={app.id}
                className="flex flex-col gap-6 bg-background p-8 md:p-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[0.65rem] tracking-[0.16em] text-accent uppercase">
                    {app.status}
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase">
                    {app.eta}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold tracking-tight uppercase">
                    {app.name}
                  </h3>
                  <p className="mt-2 leading-relaxed text-foreground/90">
                    {app.tagline}
                  </p>
                </div>

                <div className="mt-auto flex flex-col gap-3">
                  <div className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase">
                    <span>Progress</span>
                    <span>{app.progress}%</span>
                  </div>
                  <div
                    className="h-1.5 w-full overflow-hidden bg-border"
                    role="progressbar"
                    aria-valuenow={app.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${app.name} development progress`}
                  >
                    <div
                      className="h-full bg-accent"
                      style={{ width: `${app.progress}%` }}
                    />
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {app.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-border px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        ) : (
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
        )}
      </div>
    </section>
  )
}
