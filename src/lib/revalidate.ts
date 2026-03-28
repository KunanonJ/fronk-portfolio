const getBaseUrl = (): string => {
  return process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
}

export async function requestRevalidate(tags: string[]): Promise<void> {
  const secret = process.env.REVALIDATION_SECRET
  if (!secret || tags.length === 0) {
    return
  }

  try {
    const res = await fetch(`${getBaseUrl()}/api/revalidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, tags }),
    })
    if (!res.ok) {
      console.error('Revalidate request failed', res.status)
    }
  } catch (err) {
    console.error('Revalidate request error', err)
  }
}
