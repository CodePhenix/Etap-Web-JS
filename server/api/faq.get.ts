// server/api/faq.get.ts
import { readItems } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'
import { z } from 'zod'

const querySchema = z.union([
  z.object({ page: z.enum(['services', 'method', 'contact']) }),
  z.object({ service: z.string().min(1) }),
])

export async function getFaq(event: H3Event) {
  const result = await getValidatedQuery(event, query => querySchema.safeParse(query))

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Expected a `page` or a `service` query parameter',
    })
  }

  const query = result.data
  const directus = useDirectus(event)

  return await directus.request(
    readItems('faq', {
      filter: {
        archived: { _eq: false },
        ...('page' in query
          ? { page: { _eq: query.page } }
          : { service: { slug: { _eq: query.service } } }),
      },
      sort: ['sort'],
      fields: ['id', 'question', 'answer'],
    }),
  )
}

export default defineCachedEventHandler(event => getFaq(event), { maxAge: 60 * 60 , swr: true})