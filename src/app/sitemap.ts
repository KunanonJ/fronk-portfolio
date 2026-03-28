import type { MetadataRoute } from 'next'

import { getPayloadInstance } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
  const payload = await getPayloadInstance()

  const [projects, posts] = await Promise.all([
    payload.find({ collection: 'projects', limit: 200, depth: 0 }),
    payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      limit: 500,
      depth: 0,
    }),
  ])

  const staticRoutes: MetadataRoute.Sitemap = ['', '/projects', '/blog', '/contact', '/resume'].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
    }),
  )

  const projectRoutes: MetadataRoute.Sitemap = projects.docs.map((doc) => ({
    url: `${base}/projects/${doc.slug}`,
    lastModified: new Date(),
  }))

  const postRoutes: MetadataRoute.Sitemap = posts.docs.map((doc) => ({
    url: `${base}/blog/${doc.slug}`,
    lastModified: doc.publishedAt ? new Date(doc.publishedAt) : new Date(),
  }))

  return [...staticRoutes, ...projectRoutes, ...postRoutes]
}
