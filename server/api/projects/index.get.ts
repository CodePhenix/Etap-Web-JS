import { readItems } from '@directus/sdk'
import { useDirectus } from '../../utils/directus'
import type { H3Event } from 'h3'

export async function getProjects(event: H3Event) {
  const directus = useDirectus(event)

  return await directus.request(
    readItems('projets', {
      filter: { archived: { _eq: false } },
      sort: ['sort'],
      fields: ['']
    }),
  )
}
export default defineCachedEventHandler(event => getProjects(event), { maxAge: 60 * 60 , swr: true})