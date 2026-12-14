import { createError, getRouterParam } from 'h3'
import { useDirectus } from '~~/server/utils/directus'
import { getProjectDetail } from '~~/server/utils/projects'

export default defineCachedEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')

  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: 'Missing slug' })
  }
  return getProjectDetail(useDirectus(event), slug)
}, { maxAge: 60 * 60, swr: true })