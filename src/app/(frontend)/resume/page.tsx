import type { Metadata } from 'next'
import Link from 'next/link'

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Resume'
  const description = 'Experience, stack, and focus areas for Kunanon Jarat — blockchain product leader.'
  return {
    title,
    description,
    alternates: { canonical: '/resume' },
    openGraph: { title: `${title} | Kunanon Jarat`, description, url: '/resume' },
    twitter: { card: 'summary', title: `${title} | Kunanon Jarat`, description },
    robots: { index: true, follow: true },
  }
}

export default function ResumePage(): React.ReactElement {
  return (
    <main className="relative z-10 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Resume</h1>
      <p className="mt-3 max-w-2xl text-foreground/80">
        A concise overview of product leadership, Web3 delivery, and collaboration style. For full
        detail, request a PDF via{' '}
        <Link className="text-primary underline" href="/contact">
          contact
        </Link>
        .
      </p>
      <ul className="mt-8 list-disc space-y-2 pl-5 text-foreground/85">
        <li>Blockchain product development &amp; token economics</li>
        <li>GoGoCash — stablecoin-powered rewards and growth</li>
        <li>BNB Chain, Ethereum L2s, and fintech integrations</li>
        <li>Investor-ready roadmaps, metrics, and delivery cadence</li>
      </ul>
    </main>
  )
}
