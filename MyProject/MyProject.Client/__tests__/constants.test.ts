import { describe, it, expect } from 'vitest'
import { CMS_NAME, HOME_OG_IMAGE_URL } from '@/lib/constants'

describe('constants', () => {
  it('CMS_NAME is defined', () => {
    expect(CMS_NAME).toBeTruthy()
  })

  it('HOME_OG_IMAGE_URL is a valid URL', () => {
    expect(HOME_OG_IMAGE_URL).toMatch(/^https?:\/\//)
  })
})
