import { SectionHeading } from '@/components/section-heading'
import { XMark } from '@/components/x-mark'
import { upcomingApps } from '@/lib/data'
import { WaitlistForm } from '@/components/waitlist-form'

export function UpcomingApps() {
  return (
    <section id="upcoming" className="relative border-b border-border bg-card">
      <div
        aria-hidden="true"
        className="absolute inset-0 x-grid opacity-40"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="In the lab / unreleased"
          title="Next drops"
          description="Three builds currently on the bench. Join the list and you'll get the beta before anybody else."
          accent="accent"
        />

        <ol className="mt-12 border-t border-border">
          {upcomingApps.map((app, i) => (
            <li
              key={app.id}
              className="group grid gap-4 border-b border-border py-8 md:grid-cols-12 md:items-center md:gap-6"
            >
              <div className="flex items-center gap-4 md:col-span-4">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-3xl font-bold tracking-tight uppercase transition-colors group-hover:text-accent md:text-4xl">
                  {app.name}
                </h3>
              </div>

              <p className="leading-relaxed text-muted-foreground md:col-span-4">
                {app.tagline}
              </p>

              <div className="md:col-span-2">
                <div className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.16em] uppercase">
                  <span className="text-accent">{app.status}</span>
                  <span className="text-muted-foreground">
                    {app.progress}%
                  </span>
                </div>
                <div
                  className="mt-2 h-1.5 w-full bg-muted"
                  role="progressbar"
                  aria-valuenow={app.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${app.name} build progress`}
                >
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${app.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.18em] uppercase md:col-span-2 md:justify-end">
                <XMark className="size-2.5 text-primary" />
                <span className="text-muted-foreground">{app.tags.join(' / ')}</span>
                <span className="text-foreground">{app.eta}</span>
              </div>
            </li>
          ))}
        </ol>

        <WaitlistForm />
      </div>
    </section>
  )
}
