import 'dotenv/config'
import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'
import matter from 'gray-matter'
import { getPayload } from 'payload'

import config from '../src/payload.config'
import { slugify } from '../src/lib/slugify'

const emptyLexical = {
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    children: [
      {
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'text',
            format: 0,
            style: '',
            detail: 0,
            mode: 'normal',
            text: 'Migrated content — expand in Payload admin.',
            version: 1,
          },
        ],
      },
    ],
  },
} as const

async function seed(): Promise<void> {
  const payload = await getPayload({ config })

  const portfolioPath = join(process.cwd(), 'data', 'portfolio.json')
  const raw = readFileSync(portfolioPath, 'utf8')
  const portfolio = JSON.parse(raw) as {
    projects?: Array<{
      id: string
      title: string
      description: string
      url: string
    }>
  }

  const existing = await payload.find({ collection: 'projects', limit: 1, depth: 0 })
  if (existing.totalDocs > 0) {
    console.error('Projects already exist — skipping seed to avoid duplicates.')
    process.exit(0)
  }

  const projects = portfolio.projects ?? []
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i]
    if (!p) {
      continue
    }
    await payload.create({
      collection: 'projects',
      data: {
        title: p.title,
        slug: slugify(p.title),
        stack: [{ item: p.description }],
        outcomes: [{ outcome: 'Delivered end-to-end product slice (seed placeholder).' }],
        liveUrl: p.url,
        featured: i < 6,
        body: emptyLexical,
      },
      overrideAccess: true,
    })
  }

  const postsDir = join(process.cwd(), '_posts')
  let files: string[] = []
  try {
    files = readdirSync(postsDir).filter((f) => f.endsWith('.md'))
  } catch {
    files = []
  }

  for (const file of files) {
    const full = join(postsDir, file)
    const md = readFileSync(full, 'utf8')
    const { data, content } = matter(md)
    const title = String(data.title ?? file)
    const excerptSource = String(data.preview ?? data.tagline ?? content).slice(0, 160)
    await payload.create({
      collection: 'posts',
      data: {
        title,
        slug: slugify(title),
        excerpt: excerptSource,
        publishedAt: data.date ? new Date(String(data.date)).toISOString() : new Date().toISOString(),
        status: 'published',
        tags: data.tagline ? [{ tag: String(data.tagline) }] : [],
        body: emptyLexical,
      },
      overrideAccess: true,
    })
  }

  console.log('Seed complete.')
  process.exit(0)
}

seed().catch((err: unknown) => {
  console.error(err)
  process.exit(1)
})
