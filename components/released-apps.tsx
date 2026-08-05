import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { XMark } from '@/components/x-mark'
import { releasedApps } from '@/lib/data'

export function ReleasedApps() {
  const hasApps = releasedApps.length > 0

  return (
    <section id="new-releases" className="border-b border-border">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Shipped / live now"
          title="New Releases"
          description="Free or one-time purchase. No subscriptions, no ad SDKs, no telemetry you didn't agree to."
        />

        {hasApps ? (
          <div
            className={`mt-12 grid gap-px border border-border bg-border ${
              releasedApps.length > 1 ? 'md:grid-cols-2' : ''
            }`}
          >
            {releasedApps.map((app) => (
              <article
                key={app.id}
                className="flex flex-col gap-6 bg-background p-8 md:p-10"
              >
                <div className="flex items-start gap-5">
                  <Image
                    src={app.icon || '/placeholder.svg'}
                    alt={`${app.name} app icon`}
                    width={72}
                    height={72}
                    className="size-16 shrink-0 rounded-2xl border border-border object-cover md:size-[72px]"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-2xl font-bold tracking-tight uppercase">
                        {app.name}
                      </h3>
                      {app.version ? (
                        <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground">
                          v{app.version}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {app.tagline}
                    </p>
                  </div>
                </div>

                <p className="leading-relaxed text-foreground/90">
                  {app.description}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {app.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-border px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-4 border-t border-border pt-6">
                  <p className="font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase">
                    {app.platforms.join(' · ')}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {app.downloads.map((dl) => (
                      <a
                        key={dl.label}
                        href={dl.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 bg-primary px-4 py-2.5 font-mono text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        {dl.label}
                        <ArrowUpRight
                          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 border border-border bg-background">
            <div className="flex flex-col items-start gap-4 p-8 md:p-12">
              <XMark className="size-6 text-primary" />
              <h3 className="text-2xl font-bold tracking-tight text-balance uppercase md:text-3xl">
                First release coming soon
              </h3>
              <p className="max-w-md leading-relaxed text-muted-foreground">
                Check back shortly — the first Planet-X app lands here the moment
                it ships.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
