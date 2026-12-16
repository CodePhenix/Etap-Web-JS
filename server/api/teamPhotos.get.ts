import { readItems } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'

export async function getTeamPhotos(event: H3Event) {
  const directus = useDirectus(event)

  return await directus.request(
    readItems('team_photos', {
      filter: { archived: { _eq: false } },
      sort: ['sort'],
      fields: ['id', 'image', 'caption', 'alt'],
    }),
  )
}

export default defineCachedEventHandler(event => getTeamPhotos(event), { maxAge: 60 * 60 , swr: true})