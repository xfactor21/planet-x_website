export type ReleasedApp = {
  id: string
  name: string
  tagline: string
  description: string
  version: string
  platforms: string[]
  icon: string
  tags: string[]
  downloads: { label: string; href: string }[]
}

export type UpcomingApp = {
  id: string
  name: string
  tagline: string
  status: string
  progress: number
  eta: string
  tags: string[]
}

export type Release = {
  id: string
  title: string
  artist: string
  type: 'Album' | 'EP' | 'Single'
  year: string
  runtime: string
  art: string
  links: { label: string; href: string }[]
}

export const releasedApps: ReleasedApp[] = [
  {
    id: 'voidnote',
    name: 'Voidnote',
    tagline: 'Notes that self-destruct',
    description:
      'An offline-first notebook with encrypted vaults, markdown speed-writing and timed burn-after-read entries.',
    version: '2.4.1',
    platforms: ['iOS', 'Android', 'macOS'],
    icon: '/apps/voidnote.png',
    tags: ['Productivity', 'Encrypted'],
    downloads: [
      { label: 'App Store', href: '#' },
      { label: 'Google Play', href: '#' },
      { label: '.dmg', href: '#' },
    ],
  },
  {
    id: 'hexdeck',
    name: 'Hexdeck',
    tagline: 'Modular control surface',
    description:
      'Turn any device into a programmable macro deck. Wire hotkeys, shell scripts and webhooks into one grid.',
    version: '1.9.0',
    platforms: ['Windows', 'macOS', 'Linux'],
    icon: '/apps/hexdeck.png',
    tags: ['Utility', 'Open Source'],
    downloads: [
      { label: '.exe', href: '#' },
      { label: '.dmg', href: '#' },
      { label: 'AppImage', href: '#' },
    ],
  },
  {
    id: 'pulsefm',
    name: 'Pulse FM',
    tagline: 'Underground radio, no algorithm',
    description:
      'A hand-curated stream player for late-night listening. Zero ads, zero tracking, community-run stations.',
    version: '3.1.7',
    platforms: ['iOS', 'Android', 'Web'],
    icon: '/apps/pulsefm.png',
    tags: ['Music', 'Free'],
    downloads: [
      { label: 'App Store', href: '#' },
      { label: 'Google Play', href: '#' },
      { label: 'Web App', href: '#' },
    ],
  },
  {
    id: 'ghostshell',
    name: 'Ghostshell',
    tagline: 'Terminal for humans',
    description:
      'A GPU-rendered terminal with session replay, split panes and a command palette that actually remembers you.',
    version: '0.8.3',
    platforms: ['macOS', 'Linux'],
    icon: '/apps/ghostshell.png',
    tags: ['Developer', 'Beta'],
    downloads: [
      { label: '.dmg', href: '#' },
      { label: 'Homebrew', href: '#' },
      { label: 'Source', href: '#' },
    ],
  },
]

export const upcomingApps: UpcomingApp[] = [
  {
    id: 'nullpoint',
    name: 'Nullpoint',
    tagline: 'Habit tracking with teeth. Miss a day, lose the streak, forever.',
    status: 'In development',
    progress: 72,
    eta: 'Q3 2026',
    tags: ['iOS', 'Android'],
  },
  {
    id: 'crosswire',
    name: 'Crosswire',
    tagline: 'Peer-to-peer file drops between your own machines. No cloud.',
    status: 'Private beta',
    progress: 48,
    eta: 'Q4 2026',
    tags: ['Desktop', 'P2P'],
  },
  {
    id: 'xenon',
    name: 'Xenon',
    tagline: 'A sequencer built for touch. Sketch a track in ninety seconds.',
    status: 'Prototype',
    progress: 21,
    eta: '2027',
    tags: ['iPad', 'Audio'],
  },
]

export const releases: Release[] = [
  {
    id: 'night-protocol',
    title: 'Night Protocol',
    artist: 'PLANET-X',
    type: 'Album',
    year: '2026',
    runtime: '48:12',
    art: '/music/night-protocol.png',
    links: [
      { label: 'Spotify', href: '#' },
      { label: 'Apple Music', href: '#' },
      { label: 'Bandcamp', href: '#' },
    ],
  },
  {
    id: 'static-bloom',
    title: 'Static Bloom',
    artist: 'PLANET-X',
    type: 'EP',
    year: '2025',
    runtime: '22:40',
    art: '/music/static-bloom.png',
    links: [
      { label: 'Spotify', href: '#' },
      { label: 'SoundCloud', href: '#' },
      { label: 'YouTube', href: '#' },
    ],
  },
  {
    id: 'hyperdrift',
    title: 'Hyperdrift',
    artist: 'PLANET-X ft. NOVA-9',
    type: 'Single',
    year: '2026',
    runtime: '4:05',
    art: '/music/hyperdrift.png',
    links: [
      { label: 'Spotify', href: '#' },
      { label: 'Apple Music', href: '#' },
      { label: 'Tidal', href: '#' },
    ],
  },
]
