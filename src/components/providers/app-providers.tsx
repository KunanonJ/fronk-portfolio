'use client'

import { ThemeProvider } from 'next-themes'
import type { ReactNode } from 'react'

export function AppProviders(props: { children: ReactNode }): React.ReactElement {
  const { children } = props
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  )
}
