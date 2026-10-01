import { SiteHeader } from '@/components/site-header'
import { ReleasedApps } from '@/components/released-apps'
import { SiteFooter } from '@/components/site-footer'

export default function NewReleasesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <ReleasedApps />
      </main>
      <SiteFooter />
    </div>
  )
}
