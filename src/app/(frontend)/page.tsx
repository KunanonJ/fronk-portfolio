import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { HeroSection } from '@/components/home/hero-section'
import { JsonLdPerson } from '@/components/home/json-ld-person'
import { getPayloadInstance } from '@/lib/payload'

import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardTitle } from '@/components/ui/card'

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Home | Kunanon Jarat — Blockchain Product Developer'
  const description =
    'Blockchain product developer and GoGoCash founder building Web3 and fintech products for investors, partners, and collaborators.'
  return {
    title,
    description,
    alternates: { canonical: '/' },
    openGraph: {
      title,
      description,
      url: '/',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: { index: true, follow: true },
  }
}

export default async function HomePage(): Promise<React.ReactElement> {
  const payload = await getPayloadInstance()
  const featured = await payload.find({
    collection: 'projects',
    where: { featured: { equals: true } },
    limit: 12,
    sort: '-createdAt',
    depth: 1,
  })

  const recentPosts = await payload.find({
    collection: 'posts',
    where: { status: { equals: 'published' } },
    limit: 3,
    sort: '-publishedAt',
    depth: 1,
  })

  return (
    <>
      <JsonLdPerson />
      <section className="relative z-10 pt-6">
        <p className="mb-6 max-w-2xl text-base leading-relaxed text-foreground/85">
          I am Kunanon Jarat, a blockchain product developer and founder of GoGoCash. I ship Web3 and
          fintech products end-to-end—from discovery and smart economics to UX and launch—for teams
          that need a founder-minded product partner in Bangkok and globally.
        </p>
        <HeroSection
          lines={[
            <h1 key="1" className="text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Hello 👋
            </h1>,
            <h1 key="2" className="text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              I build blockchain products
            </h1>,
            <h1 key="3" className="text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              and lead GoGoCash
            </h1>,
            <h1 key="4" className="text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              in Web3 × fintech.
            </h1>,
          ]}
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact">Start a conversation</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/projects">View projects</Link>
          </Button>
        </div>
      </section>

      <section className="relative z-10 mt-20" id="work">
        <h2 className="text-2xl font-semibold">Featured work</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {featured.docs.length === 0 ? (
            <p className="text-foreground/70">
              No featured projects yet. Add content in Payload admin or run{' '}
              <code className="rounded bg-foreground/10 px-1 py-0.5 text-sm">pnpm seed</code>.
            </p>
          ) : (
            featured.docs.map((project) => {
              const img =
                typeof project.coverImage === 'object' && project.coverImage !== null
                  ? project.coverImage
                  : null
              const src = img?.url ?? ''
              return (
                <Link key={project.id} href={`/projects/${project.slug}`} className="group block">
                  <Card className="h-full transition-transform group-hover:-translate-y-0.5">
                    {src ? (
                      <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-lg">
                        <Image
                          src={src}
                          alt={img?.alt ?? project.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    ) : null}
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription className="mt-2 line-clamp-3">
                      {Array.isArray(project.stack)
                        ? project.stack
                            .map((s) => s.item)
                            .filter(Boolean)
                            .join(' · ') || 'Case study'
                        : 'Case study'}
                    </CardDescription>
                  </Card>
                </Link>
              )
            })
          )}
        </div>
      </section>

      <section className="relative z-10 mt-20" id="writing">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">Latest writing</h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/blog">All posts</Link>
          </Button>
        </div>
        <ul className="mt-6 space-y-4">
          {recentPosts.docs.map((post) => (
            <li key={post.id}>
              <Link href={`/blog/${post.slug}`} className="text-lg font-medium hover:underline">
                {post.title}
              </Link>
              <p className="text-sm text-foreground/70">{post.excerpt}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
