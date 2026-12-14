import { useDirectus } from '../utils/directus'
import { getFaq, querySchema } from '../utils/faq'


export default defineCachedEventHandler( async (event) => {
  const result =  await getValidatedQuery(event, query => querySchema.safeParse(query))

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Expected a `page` or a `service` query parameter',
    })
  }

  return getFaq(useDirectus(event), result.data)
}, { maxAge: 60 * 60, swr: true })