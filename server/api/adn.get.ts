import { readItems } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'

export async function getAdn(event: H3Event) {
  const directus = useDirectus(event)

  return await directus.request(
    readItems('adn'),
  )
}

export default defineCachedEventHandler(event => getAdn(event), { maxAge: 60 * 60 , swr: true})