'use client'

/**
 * Client Firebase app + Analytics placeholders. Use NEXT_PUBLIC_* env vars from Firebase console.
 * Do not import in Server Components or Route Handlers.
 */
export function getFirebaseClientConfig(): {
  apiKey?: string
  projectId?: string
} {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  }
}
