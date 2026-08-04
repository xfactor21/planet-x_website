'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { XMark } from '@/components/x-mark'

const links = [
  { label: 'New Releases', href: '#new-releases' },
  { label: 'Coming Soon', href: '#coming-soon' },
  { label: 'Join Beta Test', href: '#join-beta' },
  { label: 'xFactor Music', href: '#xfactor-music' },
  // Placeholder for a 5th nav item to be added later.
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-8">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm font-bold tracking-[0.2em] uppercase"
        >
          <span className="flex size-7 items-center justify-center bg-primary text-primary-foreground">
            <XMark className="size-4" />
          </span>
          <span>
            Planet<span className="text-primary">-X</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 font-mono text-xs tracking-[0.16em] uppercase">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group flex items-center gap-1.5 px-3 py-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <XMark className="size-2 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#join-beta"
            className="hidden bg-primary px-4 py-2 font-mono text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-accent hover:text-accent-foreground md:inline-block"
          >
            Join beta
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex size-9 items-center justify-center border border-border text-foreground md:hidden"
          >
            <span className="sr-only">
              {open ? 'Close menu' : 'Open menu'}
            </span>
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-background md:hidden"
        >
          <ul className="flex flex-col p-4 font-mono text-sm tracking-[0.16em] uppercase">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 border-b border-border py-3 text-muted-foreground"
                >
                  <XMark className="size-2.5 text-primary" />
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="#join-beta"
                onClick={() => setOpen(false)}
                className="block bg-primary px-4 py-3 text-center font-bold text-primary-foreground"
              >
                Join beta
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
