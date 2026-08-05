import { SiteHeader } from '@/components/site-header'
import { JoinBeta } from '@/components/join-beta'
import { SiteFooter } from '@/components/site-footer'

export default function BetaPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <JoinBeta />
      </main>
      <SiteFooter />
    </div>
  )
}
