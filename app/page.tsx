import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { XMarquee } from '@/components/x-marquee'
import { ReleasedApps } from '@/components/released-apps'
import { UpcomingApps } from '@/components/upcoming-apps'
import { JoinBeta } from '@/components/join-beta'
import { MusicSection } from '@/components/music-section'
import { StudioSection } from '@/components/studio-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <XMarquee />
        <ReleasedApps />
        <UpcomingApps />
        <JoinBeta />
        <MusicSection />
        <StudioSection />
      </main>
      <SiteFooter />
    </div>
  )
}
