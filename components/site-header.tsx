'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { XMark } from '@/components/x-mark'

const links = [
  { label: 'New Releases', href: '/new-releases' },
  { label: 'Coming Soon', href: '/coming-soon' },
  { label: 'Join Beta Test', href: '/beta' },
  { label: 'xFactor Music', href: '/music' },
  // Placeholder for a 5th nav item to be added later.
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-8">
        
          href="/"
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
          
            href="/beta"
            className="hidden bg-primary px-4 py-2 font-mono text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-accent hover:text-accent-foreground md:inline-block"
          >
