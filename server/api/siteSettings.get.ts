import { readItems } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'

export async function getSiteSettings(event: H3Event) {
  const directus = useDirectus(event)

  return await directus.request(
    readItems('site_settings'),
  )
}

export default defineEventHandler(event => getSiteSettings(event))
