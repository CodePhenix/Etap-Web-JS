import { readItems } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'

export async function getReviews(event: H3Event) {
  const directus = useDirectus(event)

  return await directus.request(
    readItems('reviews', {
      filter: { archived: { _eq: false } },
      sort: ['sort'],
    }),
  )
}

export default defineCachedEventHandler(event => getReviews(event), { maxAge: 60 * 60 , swr: true})