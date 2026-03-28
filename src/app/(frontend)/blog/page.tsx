import type { Metadata } from 'next'
import Link from 'next/link'

import { getPayloadInstance } from '@/lib/payload'

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Blog'
  const description =
    'Notes on DeFi product strategy, Web3 UX, stablecoin models, and shipping blockchain products.'
  return {
    title,
    description,
    alternates: { canonical: '/blog' },
    openGraph: { title: `${title} | Kunanon Jarat`, description, url: '/blog' },
    twitter: { card: 'summary_large_image', title: `${title} | Kunanon Jarat`, description },
    robots: { index: true, follow: true },
  }
}

export default async function BlogIndexPage(): Promise<React.ReactElement> {
  const payload = await getPayloadInstance()
  const posts = await payload.find({
    collection: 'posts',
    where: { status: { equals: 'published' } },
    limit: 50,
    sort: '-publishedAt',
  })

  return (
    <main className="relative z-10 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
      <p className="mt-3 max-w-2xl text-foreground/80">
        Practical answers on building and scaling Web3 products—written for founders, investors, and
        builders.
      </p>
      <ul className="mt-10 space-y-8">
        {posts.docs.map((post) => (
          <li key={post.id} className="border-b border-foreground/10 pb-8 dark:border-white/10">
            <Link href={`/blog/${post.slug}`} className="text-2xl font-semibold hover:underline">
              {post.title}
            </Link>
            <p className="mt-2 text-foreground/75">{post.excerpt}</p>
            {post.publishedAt ? (
              <p className="mt-2 text-sm text-foreground/55">
                {new Date(post.publishedAt).toLocaleDateString()}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </main>
  )
}
