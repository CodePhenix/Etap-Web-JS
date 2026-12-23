import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getFaq, querySchema } from '../../server/utils/faq'
import type { Directus } from '../../server/utils/directus'

const fakeClient = { request: vi.fn() }

beforeEach(() => {
  fakeClient.request.mockReset()
})

describe('getFaq', ()  => {
  it.each([
    {page: 'services'},
    {page: 'method'},
    {page: 'contact'},
    {service: 'creation'}
  ] as const)('return the correct question with the correct params',  async (param) => {
    const mockedData = {question: 'My test work', answer: 'yes'}
    fakeClient.request.mockResolvedValue([mockedData])
    const result = await getFaq(fakeClient as unknown as Directus, param)

    expect(fakeClient.request).toHaveBeenCalled()

    expect(result).toEqual([mockedData])
  })
})

describe('querySchema validation', () => {
  it.each([
    {page: 'service'},
    {page: 'methode'},
    {page: 'inconnue'},
    {service: ''},
    {}
  ])('reject invalid query ', (param) => {
    expect(querySchema.safeParse(param).success).toBe(false)
  })

  it.each([
    {page: 'services'},
    {page: 'method'},
    {page: 'contact'},
    {service: 'creation'},
  ])('return the valid params ', (param) => {
    expect(querySchema.safeParse(param).success).toBe(true)
  })
})


