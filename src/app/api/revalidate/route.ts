import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

type Body = {
  secret?: string
  tags?: string[]
}

export async function POST(request: Request): Promise<Response> {
  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  if (!body.secret || body.secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const tags = Array.isArray(body.tags) ? body.tags : []
  for (const tag of tags) {
    if (typeof tag === 'string' && tag.length > 0) {
      revalidateTag(tag, 'default')
    }
  }

  return NextResponse.json({ revalidated: true, tags })
}
