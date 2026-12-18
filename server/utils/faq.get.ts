// server/api/faq.get.ts
import { readItems } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'
import { z } from 'zod'
import type { Directus } from './directus'
import { createError } from 'h3'

const querySchema = z.union([
  z.object({ page: z.enum(['services', 'method', 'contact']) }),
  z.object({ service: z.string().min(1) }),
])

export async function getFaq(directus: Directus, params: {page: 'services' |'method'|'contact'} | {service: string}) {
  const result = await getValidatedQuery(params, query => querySchema.safeParse(query))

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Expected a `page` or a `service` query parameter',
    })
  }

  const query = result.data
  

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
