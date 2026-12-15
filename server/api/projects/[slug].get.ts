import { readItems } from '@directus/sdk'
import { useDirectus } from '../../utils/directus'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const directus = useDirectus(event)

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
})