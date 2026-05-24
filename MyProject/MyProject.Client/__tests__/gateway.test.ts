import { describe, it, expect } from 'vitest'
import { client, isServerRoute, getRedirect, Routes } from '@/lib/gateway'

describe('client', () => {
  it('is defined', () => {
    expect(client).toBeDefined()
  })

  it('has api method', () => {
    expect(typeof client.api).toBe('function')
  })

  it('has baseUrl property', () => {
    expect(client).toHaveProperty('baseUrl')
  })
})

describe('isServerRoute', () => {
  it('returns true for /api routes', () => {
    expect(isServerRoute('/api/courses')).toBe(true)
  })

  it('returns true for /Identity routes', () => {
    expect(isServerRoute('/Identity/Login')).toBe(true)
  })

  it('returns false for /courses route', () => {
    expect(isServerRoute('/courses')).toBe(false)
  })

  it('returns false for empty path', () => {
    expect(isServerRoute('')).toBe(false)
  })
})

describe('getRedirect', () => {
  it('extracts redirect from URLSearchParams', () => {
    const params = new URLSearchParams('redirect=/courses')
    expect(getRedirect(params)).toBe('/courses')
  })

  it('extracts redirect from plain object', () => {
    const params = { redirect: '/profile' }
    expect(getRedirect(params)).toBe('/profile')
  })

  it('returns null when no redirect', () => {
    const params = new URLSearchParams('')
    expect(getRedirect(params)).toBeNull()
  })

  it('takes first value from array', () => {
    const params = { redirect: ['/courses', '/admin'] }
    expect(getRedirect(params)).toBe('/courses')
  })
})

describe('Routes', () => {
  it('signin builds url without redirect', () => {
    expect(Routes.signin()).toBe('/signin')
  })

  it('signin builds url with redirect', () => {
    expect(Routes.signin('/courses')).toBe('/signin?redirect=/courses')
  })

  it('forbidden returns correct path', () => {
    expect(Routes.forbidden()).toBe('/forbidden')
  })
})
