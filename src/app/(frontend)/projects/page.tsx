import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { getPayloadInstance } from '@/lib/payload'

import { Card, CardDescription, CardTitle } from '@/components/ui/card'

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Projects'
  const description =
    'Selected blockchain and fintech work: product strategy, smart economics, UX, and shipping to market.'
  return {
    title,
    description,
    alternates: { canonical: '/projects' },
    openGraph: { title: `${title} | Kunanon Jarat`, description, url: '/projects' },
    twitter: { card: 'summary_large_image', title: `${title} | Kunanon Jarat`, description },
    robots: { index: true, follow: true },
  }
}

export default async function ProjectsIndexPage(): Promise<React.ReactElement> {
  const payload = await getPayloadInstance()
  const projects = await payload.find({
    collection: 'projects',
    limit: 100,
    sort: '-createdAt',
    depth: 1,
  })

  return (
    <main className="relative z-10 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <p className="mt-3 max-w-2xl text-foreground/80">
        Case studies across Web3 infrastructure, consumer fintech, and growth experiments—built with
        measurable outcomes.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.docs.map((project) => {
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
                        .map((entry) => entry.item)
                        .filter(Boolean)
                        .join(' · ')
                    : ''}
                </CardDescription>
              </Card>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
