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
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  const project = result.docs[0]
  if (!project) {
    return { title: 'Project' }
  }
  const title = project.title
  const description =
    Array.isArray(project.outcomes) && project.outcomes.length > 0
      ? String(project.outcomes[0]?.outcome ?? project.title)
      : project.title
  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: `${title} | Kunanon Jarat`,
      description,
      url: `/projects/${slug}`,
      type: 'article',
    },
    twitter: { card: 'summary_large_image', title: `${title} | Kunanon Jarat`, description },
    robots: { index: true, follow: true },
  }
}

export default async function ProjectDetailPage(props: Args): Promise<React.ReactElement> {
  const { slug } = await props.params
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  })
  const project = result.docs[0]
  if (!project) {
    notFound()
  }

  const img =
    typeof project.coverImage === 'object' && project.coverImage !== null ? project.coverImage : null
  const src = img?.url ?? ''

  const softwareLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    url: project.liveUrl ?? undefined,
    author: { '@type': 'Person', name: 'Kunanon Jarat' },
  }

  return (
    <main className="relative z-10 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareLd) }}
      />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Button asChild variant="ghost" size="sm">
          <Link href="/projects">← All projects</Link>
        </Button>
        {project.liveUrl ? (
          <Button asChild size="sm">
            <Link href={project.liveUrl} target="_blank" rel="noreferrer">
              Live project
            </Link>
          </Button>
        ) : null}
      </div>
      <p className="text-sm text-foreground/60">Last updated · {new Date().toISOString().slice(0, 10)}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h1>
      {src ? (
        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-xl">
          <Image
            src={src}
            alt={img?.alt ?? project.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>
      ) : null}
      <ul className="mt-8 flex flex-wrap gap-2 text-sm">
        {Array.isArray(project.stack)
          ? project.stack.map((entry) => (
              <li
                key={entry.id ?? entry.item}
                className="rounded-full border border-foreground/15 px-3 py-1 dark:border-white/15"
              >
                {entry.item}
              </li>
            ))
          : null}
      </ul>
      {Array.isArray(project.outcomes) && project.outcomes.length > 0 ? (
        <ul className="mt-6 list-disc space-y-2 pl-5 text-foreground/85">
          {project.outcomes.map((o) => (
            <li key={o.id ?? o.outcome}>{o.outcome}</li>
          ))}
        </ul>
      ) : null}
      <div className="mt-10 max-w-none space-y-4 leading-relaxed text-foreground/90">
        {project.body ? <RichText data={project.body} /> : null}
      </div>
    </main>
  )
}
