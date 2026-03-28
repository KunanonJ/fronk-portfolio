/**
 * Server-only Firebase Admin SDK. Wire credentials via Firebase Secret Manager in production.
 * Do not import from client components.
 */
export function getFirebaseAdminStatus(): { configured: boolean } {
  const hasServiceAccount = Boolean(process.env.FIREBASE_SERVICE_ACCOUNT)
  return { configured: hasServiceAccount }
}
