import { XMark } from '@/components/x-mark'

const columns = [
  {
    title: 'Apps',
    links: [
      { label: 'New Releases', href: '#new-releases' },
      { label: 'Coming Soon', href: '#coming-soon' },
      { label: 'Join Beta Test', href: '#join-beta' },
    ],
  },
  {
    title: 'Listen',
    links: [{ label: 'xFactor Music', href: '#xfactor-music' }],
  },
  {
    title: 'Studio',
    links: [
      { label: 'The Studio', href: '#studio' },
      { label: 'Contact', href: 'mailto:hello@planet-x.dev' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 font-mono text-sm font-bold tracking-[0.2em] uppercase">
              <span className="flex size-7 items-center justify-center bg-primary text-primary-foreground">
                <XMark className="size-4" />
              </span>
              Planet<span className="text-primary">-X</span> Development
            </p>
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
              Apps, sound and signal. Built somewhere dark, released everywhere.
            </p>
            <a
              href="mailto:hello@planet-x.dev"
              className="mt-6 inline-block border-b border-accent pb-0.5 font-mono text-xs tracking-[0.16em] text-accent uppercase"
            >
              hello@planet-x.dev
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="font-mono text-[0.65rem] tracking-[0.22em] text-muted-foreground uppercase">
                  {col.title}
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-foreground/80 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Planet-X Development</p>
          <p className="flex items-center gap-2">
            <XMark className="size-2.5 text-primary" />
            Built in the dark
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none -mb-8 select-none text-center text-[8rem] leading-none font-bold text-stroke-primary opacity-25 md:-mb-16 md:text-[16rem]"
      >
        XXXX
      </div>
    </footer>
  )
}
