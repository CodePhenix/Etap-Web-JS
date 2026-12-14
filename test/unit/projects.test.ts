import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getProjectDetail } from '../../server/utils/projects'
import type { Directus } from '../../server/utils/directus'

const fakeClient = { request: vi.fn() }

beforeEach(() => {
  fakeClient.request.mockReset()
})

describe('getProjectDetail', ()  => {
  it('returns the project when the slug exists',  async () => {
    const mockedData = {title: 'Site Asso', slug: 'site-asso'}
    fakeClient.request.mockResolvedValue([mockedData])

    const result = await getProjectDetail(fakeClient as unknown as Directus, 'site-asso')

    expect(result).toEqual(mockedData)
  })

  it('returns 404 when the slug does not exist', async() => {
    const expectedError = { statusCode: 404, statusMessage: 'Project not found' }
    fakeClient.request.mockResolvedValue([])
    await expect(getProjectDetail(fakeClient as unknown as Directus, 'coca')).rejects.toMatchObject(expectedError)
  })
})


