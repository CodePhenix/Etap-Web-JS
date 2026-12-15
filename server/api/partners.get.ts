import { readItems } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'

export async function getPartners(event: H3Event) {
  const directus = useDirectus(event)

  return await directus.request(
    readItems('partners', {
      filter: { archived: { _eq: false } },
      sort: ['sort'],
    }),
  )
}

export default defineEventHandler(event => getPartners(event))