import type { Metadata } from 'next'

import { ContactForm } from '@/components/contact/contact-form'

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Contact'
  const description =
    'Reach Kunanon Jarat for Web3 product development, partnerships, and GoGoCash-related inquiries.'
  return {
    title,
    description,
    alternates: { canonical: '/contact' },
    openGraph: { title: `${title} | Kunanon Jarat`, description, url: '/contact' },
    twitter: { card: 'summary_large_image', title: `${title} | Kunanon Jarat`, description },
    robots: { index: true, follow: true },
  }
}

export default function ContactPage(): React.ReactElement {
  return (
    <main className="relative z-10 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-3 max-w-2xl text-foreground/80">
        Tell me about your product stage, chain, and timeline. I respond to serious collaboration and
        investor conversations first.
      </p>
      <ContactForm />
    </main>
  )
}
