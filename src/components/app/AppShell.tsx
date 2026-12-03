import type { ReactNode } from 'react'
import ErrorBoundary from './ErrorBoundary'
import SiteFooter from '../navigation/SiteFooter'
import SiteHeader from '../navigation/SiteHeader'

type Props = {
  children: ReactNode
}

export default function AppShell({ children }: Props) {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-bgPrimary text-warmIvory">
        <SiteHeader />

        <main className="pb-24 sm:pb-0 sm:pt-20">{children}</main>
        <SiteFooter />
      </div>
    </ErrorBoundary>
  )
}

