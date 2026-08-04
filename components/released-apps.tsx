import Image from 'next/image'
import { Download } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { XMark } from '@/components/x-mark'
import { releasedApps } from '@/lib/data'

export function ReleasedApps() {
  return (
    <section id="released" className="border-b border-border">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Shipped / live now"
          title="Released apps"
          description="Free or one-time purchase. No subscriptions, no ad SDKs, no telemetry you didn't agree to."
        />

        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
          {releasedApps.map((app) => (
            <article
              key={app.id}
              className="group relative flex flex-col bg-background p-6 transition-colors hover:bg-card md:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute right-0 top-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full"
              />
              <div className="flex items-start gap-5">
                <div className="relative size-16 shrink-0 overflow-hidden border border-border md:size-20">
                  <Image
                    src={app.icon || '/placeholder.svg'}
                    alt={`${app.name} app icon`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 
                      className={`text-2xl tracking-tight uppercase ${
                        app.id === 'xmemiors' 
                          ? 'font-normal' 
                          : 'font-bold'
                      }`}
                      style={app.id === 'xmemiors' ? { fontFamily: '"Poppins", sans-serif' } : undefined}
                    >
                      {app.name}
                    </h3>
                    <span className="font-mono text-[0.65rem] tracking-[0.14em] text-muted-foreground">
                      v{app.version}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs tracking-[0.14em] text-accent uppercase">
                    {app.tagline}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {app.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-border px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.16em] text-muted-foreground uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-6 leading-relaxed text-muted-foreground">
                {app.description}
              </p>

              <div className="mt-6 flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
                <XMark className="size-2.5 text-primary" />
                {app.platforms.join(' / ')}
              </div>

              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {app.downloads.map((dl, i) => (
                  <a
                    key={dl.label}
                    href={dl.href}
                    className={
                      i === 0
                        ? 'inline-flex items-center gap-2 bg-primary px-4 py-2.5 font-mono text-[0.7rem] font-bold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-accent hover:text-accent-foreground'
                        : 'inline-flex items-center gap-2 border border-border px-4 py-2.5 font-mono text-[0.7rem] font-bold tracking-[0.16em] text-foreground uppercase transition-colors hover:border-accent hover:text-accent'
                    }
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    {dl.label}
                    <span className="sr-only">{` — download ${app.name}`}</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
