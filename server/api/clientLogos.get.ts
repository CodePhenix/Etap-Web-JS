import { readItems } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'

export async function getClientLogos(event: H3Event) {
  const directus = useDirectus(event)

  return await directus.request(
    readItems('client_logos'),
  )
}

export default defineCachedEventHandler(event => getClientLogos(event), { maxAge: 60 * 60 , swr: true})