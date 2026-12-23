import { readItems } from '@directus/sdk'
import type { Directus } from './directus'
import { createError } from 'h3'

export async function  getProjectDetail ( directus: Directus, slug: string) {

  const projects = await directus.request(
    readItems('projects', {
      filter: {
        slug: { _eq: slug },
        archived: { _eq: false },
      },
      fields: [
        '*',
        { service: ['title', 'slug'] },
        { review: ['quote', 'firstname', 'lastname', 'job', 'company'] },
        { technologies: ['reason', { technologies_id: ['name'] }] },
        { images: [{ directus_files_id: ['id', 'title'] }] },
      ],
      limit: 1,
    }),
  )

  if (!projects.length) {
    throw createError({ statusCode: 404, statusMessage: 'Project not found' })
  }

  return projects[0]
}

