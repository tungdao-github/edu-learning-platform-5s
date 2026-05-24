import { describe, it, expect } from 'vitest'
import { cn, sanitizeForUi } from '@/lib/utils'

describe('utils additional', () => {
  it('cn merges class names', () => {
    const result = cn('foo', 'bar')
    expect(result).toBe('foo bar')
  })

  it('cn handles conditional classes', () => {
    const result = cn('base', false && 'hidden', 'visible')
    expect(result).toBe('base visible')
  })

  it('sanitizeForUi returns empty object for null', () => {
    expect(sanitizeForUi(null)).toEqual({})
  })

  it('sanitizeForUi returns empty object for undefined', () => {
    expect(sanitizeForUi(undefined)).toEqual({})
  })

  it('sanitizeForUi passes through normal values', () => {
    const input = { name: 'test', value: 42 }
    const result = sanitizeForUi(input)
    expect(result.name).toBe('test')
    expect(result.value).toBe(42)
  })
})
