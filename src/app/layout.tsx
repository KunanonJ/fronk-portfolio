import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import type { ReactNode } from 'react'

import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Kunanon Jarat | Blockchain Product Developer',
    template: '%s | Kunanon Jarat',
  },
  description:
    'Blockchain product developer and founder of GoGoCash — Web3, fintech, and product leadership.',
}

export default function RootLayout(props: { children: ReactNode }): React.ReactElement {
  const { children } = props
  return (
    <html lang="en" suppressHydrationWarning className={GeistSans.variable}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  )
}
