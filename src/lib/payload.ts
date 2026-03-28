import configPromise from '@payload-config'
import { getPayload as getPayloadFromPayload } from 'payload'

export async function getPayloadInstance() {
  const config = await configPromise
  return getPayloadFromPayload({ config })
}
