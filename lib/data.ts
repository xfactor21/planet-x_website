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

// No fabricated content — real entries get added here as apps and records ship.
export const releasedApps: ReleasedApp[] = []

export const upcomingApps: UpcomingApp[] = []

export const releases: Release[] = []
