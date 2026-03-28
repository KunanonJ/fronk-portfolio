import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Projects } from './collections/Projects'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const mongoUrl =
  (process.env.FIRESTORE_MONGODB_URI ?? process.env.DATABASE_URL ?? '').trim()

/** Local dev without Docker/Mongo: set USE_SQLITE=true in .env */
const useSqlite =
  process.env.USE_SQLITE === 'true' ||
  mongoUrl === '' ||
  mongoUrl === 'sqlite'

const db = useSqlite
  ? sqliteAdapter({
      client: {
        url: `file:${path.resolve(dirname, '..', 'payload-local.sqlite')}`,
      },
    })
  : mongooseAdapter({
      url: mongoUrl,
    })

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Posts, Projects],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db,
  sharp,
  plugins: [],
})
