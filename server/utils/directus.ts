import type { H3Event } from 'h3'
import { createDirectus, rest, staticToken } from '@directus/sdk'

export function useDirectus(event: H3Event) {
  const config = useRuntimeConfig(event)

  return createDirectus(config.directusUrl)
    .with(staticToken(config.directusToken))
    .with(rest())
}