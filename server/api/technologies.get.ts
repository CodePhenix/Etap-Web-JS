import { readItems } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'

export async function getTechnologies(event: H3Event) {
  const directus = useDirectus(event)

  return await directus.request(
    readItems('technologies', {
      filter: { archived: { _eq: false } },
      sort: ['sort'],
      fields: ['id', 'name'],
    }),
  )
}

export default defineCachedEventHandler(event => getTechnologies(event), { maxAge: 60 * 60 , swr: true})