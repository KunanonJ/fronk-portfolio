import type { ReactNode } from 'react'

import { AppProviders } from '@/components/providers/app-providers'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'

export const dynamic = 'force-dynamic'

export default function FrontendLayout(props: { children: ReactNode }): React.ReactElement {
  const { children } = props
  return (
    <AppProviders>
      <div className="relative isolate min-h-screen overflow-x-hidden">
        <div className="gradient-orb top-0" aria-hidden />
        <div className="gradient-orb bottom-0 rotate-180" aria-hidden />
        <div className="relative z-10 mx-auto max-w-5xl px-4">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </div>
    </AppProviders>
  )
}
