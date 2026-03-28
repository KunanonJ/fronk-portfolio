import type { Metadata } from 'next'

import config from '@payload-config'
import { RootPage, generatePageMetadata } from '@payloadcms/next/views'

import { importMap } from '../importMap.js'

type Args = {
  params: Promise<{ segments?: string[] }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

type PayloadSearchParams = Promise<{ [key: string]: string | string[] }>
type PayloadParams = Promise<{ segments: string[] }>

export async function generateMetadata(args: Args): Promise<Metadata> {
  return generatePageMetadata({
    config,
    params: args.params as PayloadParams,
    searchParams: args.searchParams as PayloadSearchParams,
  })
}

export default async function AdminPage(args: Args): Promise<React.ReactElement> {
  return RootPage({
    config,
    params: args.params as PayloadParams,
    searchParams: args.searchParams as PayloadSearchParams,
    importMap,
  })
}
