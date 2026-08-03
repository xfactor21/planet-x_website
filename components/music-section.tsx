import Image from 'next/image'
import { Play } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { releases } from '@/lib/data'

export function MusicSection() {
  return (
    <section id="music" className="border-b border-border">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Out on every platform"
          title="Sound from Planet-X"
          description="Late-night electronic records written in the same room as the code. Stream anywhere you already listen."
        />

        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {releases.map((release) => (
            <article key={release.id} className="group bg-background">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={release.art || '/placeholder.svg'}
                  alt={`${release.title} cover art`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-background/70 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="flex size-16 items-center justify-center bg-primary text-primary-foreground">
                    <Play className="size-6" aria-hidden="true" />
                  </span>
                </div>
                <span className="absolute left-0 top-0 bg-accent px-2.5 py-1 font-mono text-[0.6rem] font-bold tracking-[0.18em] text-accent-foreground uppercase">
                  {release.type}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold tracking-tight uppercase">
                  {release.title}
                </h3>
                <p className="mt-1 font-mono text-[0.7rem] tracking-[0.16em] text-muted-foreground uppercase">
                  {release.artist} — {release.year} — {release.runtime}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {release.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-block border border-border px-3 py-2 font-mono text-[0.65rem] font-bold tracking-[0.16em] uppercase transition-colors hover:border-primary hover:text-primary"
                      >
                        {link.label}
                        <span className="sr-only">{` — listen to ${release.title}`}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
