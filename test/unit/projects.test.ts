import { describe, expect, it, vi } from 'vitest'
import { getProjectDetail } from '../../server/utils/projects'

const fakeClient = { request: vi.fn() }

describe('Testing that project exist', () => {
  it('should return the correct data', () => {
    const result = fakeClient.request.mockResolvedValue({name: 'coca'})
  })
})


