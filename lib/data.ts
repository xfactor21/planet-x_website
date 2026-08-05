export type ReleasedApp = {
  id: string
  name: string
  tagline: string
  description: string
  version?: string
  platforms: string[]
  icon: string
  tags: string[]
  downloads: { label: string; href: string }[]
  /** When true, the card is blurred behind an 18+ age gate until the visitor confirms. */
  mature?: boolean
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

// Real entries only — add new apps here as they ship.
export const releasedApps: ReleasedApp[] = [
  {
    id: 'studyhive',
    name: 'StudyHive',
    tagline: 'Learn Together. Grow Together.',
    description:
      'A collaborative study space that brings people together to learn, share, and level up — built for the web, works everywhere.',
    platforms: ['Designed for Mobile — Works Everywhere'],
    icon: '/apps/studyhive.png',
    tags: ['Social Networking', 'Productivity', 'Self-Improvement'],
    downloads: [
      { label: 'Launch App', href: 'https://studyhive-a-psi.vercel.app/' },
    ],
  },
  {
    id: 'bdxm',
    name: 'bdXm: eXplore Each Other',
    tagline: 'BDSM for Couples, or Get Matched with Someone Nearby',
    description:
      'A private space to explore intimacy — deepen things with your partner, or get matched with like-minded people nearby.',
    platforms: ['Designed for Mobile — Works Everywhere'],
    icon: '/apps/bdxm.png',
    tags: ['Relationship', 'Networking', 'Self-Improvement'],
    downloads: [{ label: 'Launch App', href: 'https://bdxm-beta.vercel.app/' }],
    mature: true,
  },
]

export const upcomingApps: UpcomingApp[] = []

export const releases: Release[] = []
