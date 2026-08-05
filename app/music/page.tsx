import { SiteHeader } from '@/components/site-header'
import { MusicSection } from '@/components/music-section'
import { SiteFooter } from '@/components/site-footer'

export default function MusicPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <MusicSection />
      </main>
      <SiteFooter />
    </div>
  )
}
