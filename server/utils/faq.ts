import { z } from 'zod'
import { readItems } from '@directus/sdk'
import type { Directus } from './directus'
import type { FaqPage } from '../../shared/types/directus'

export const querySchema = z.union([
  z.object({ page: z.enum(['services', 'method', 'contact']) }),
  z.object({ service: z.string().min(1) }),
])

export async function getFaq(directus: Directus, params: {page: FaqPage} | {service: string}) {
  
  return  directus.request(
    readItems('faq', {
      filter: {
        archived: { _eq: false },
        ...('page' in params
          ? { page: { _eq: params.page } }
          : { service: { slug: { _eq: params.service } } }),
      },
      sort: ['sort'],
      fields: ['id', 'question', 'answer'],
    }),
  )
}
