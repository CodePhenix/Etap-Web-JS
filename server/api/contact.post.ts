import { createItem } from '@directus/sdk'
import { useDirectus } from '../utils/directus'
import type { H3Event } from 'h3'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().trim().min(1),
  structure_name: z.string().trim().optional(),
  email: z.email(),
  phone: z.string().trim().optional(),
  structure_type: z.enum(['asso', 'small_company', 'institution', 'independent', 'other']).optional(),
  needs: z.array(z.enum(['showcase_website', 'e_commerce', 'website_testing', 'auto_task', 'unknown'])).optional(),
  existing_website: z.enum(['not_yet', 'need_remake', 'need_change']).optional(),
  message: z.string().trim().min(1),
  gdpr_consent: z.literal(true),
  website: z.string().max(0).optional(),
})

export async function postContactMessage(event: H3Event) {
  const result = await readValidatedBody(event, body => contactSchema.safeParse(body))

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid form data',
      data: z.treeifyError(result.error),
    })
  }

  const { website, ...message } = result.data

  const directus = useDirectus(event)
  await directus.request(createItem('contact_message', message))

  setResponseStatus(event, 201)
  return { success: true }
}

export default defineEventHandler(event => postContactMessage(event))
