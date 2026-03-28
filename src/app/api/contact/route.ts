import { NextResponse } from 'next/server'

type ContactBody = {
  name?: unknown
  email?: unknown
  message?: unknown
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

export async function POST(request: Request): Promise<Response> {
  let body: ContactBody
  try {
    body = (await request.json()) as ContactBody
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (!isNonEmptyString(body.name) || !isNonEmptyString(body.email) || !isNonEmptyString(body.message)) {
    return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
  }

  // Wire to Firestore + Cloud Functions (Resend) per infrastructure rules.
  // Until Firebase Admin is configured, accept and acknowledge to keep the UX functional.
  if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
    return NextResponse.json({
      ok: true,
      note: 'Contact stored locally is not enabled until Firebase is configured.',
    })
  }

  return NextResponse.json({ ok: true })
}
