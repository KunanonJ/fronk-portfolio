import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { getPayloadInstance } from '@/lib/payload'

import { Button } from '@/components/ui/button'

type Args = { params: Promise<{ slug: string }> }

export async function generateMetadata(props: Args): Promise<Metadata> {
  const { slug } = await props.params
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    limit: 1,
    depth: 1,
  })
  const post = result.docs[0]
  if (!post) {
    return { title: 'Blog post' }
  }
  const title = post.title
  const description = post.excerpt
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: `${title} | Kunanon Jarat`,
      description,
      url: `/blog/${slug}`,
      type: 'article',
    },
    twitter: { card: 'summary_large_image', title: `${title} | Kunanon Jarat`, description },
    robots: { index: true, follow: true },
  }
}

export default async function BlogPostPage(props: Args): Promise<React.ReactElement> {
  const { slug } = await props.params
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    limit: 1,
    depth: 2,
  })
  const post = result.docs[0]
  if (!post) {
    notFound()
  }

  const img =
    typeof post.coverImage === 'object' && post.coverImage !== null ? post.coverImage : null
  const src = img?.url ?? ''

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Who is Kunanon Jarat?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kunanon Jarat is a blockchain product developer and founder of GoGoCash, building Web3 and fintech products.',
        },
      },
    ],
  }

  return (
    <article className="relative z-10 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <Button asChild variant="ghost" size="sm">
        <Link href="/blog">← All posts</Link>
      </Button>
      <p className="mt-4 text-sm text-foreground/60">
        Published {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : 'recently'}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>
      <p className="mt-4 text-lg text-foreground/80">{post.excerpt}</p>
      {src ? (
        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-xl">
          <Image
            src={src}
            alt={img?.alt ?? post.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>
      ) : null}
      <div className="mt-10 max-w-none space-y-4 leading-relaxed text-foreground/90">
        <RichText data={post.body} />
      </div>
    </article>
  )
}
