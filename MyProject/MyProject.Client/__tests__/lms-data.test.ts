import { describe, it, expect } from 'vitest'
import { courses, categories, getCourse, allCourses } from '@/lib/lms-data'

describe('lms-data', () => {
  it('should have 7 total courses', () => {
    expect(allCourses.length).toBe(7)
  })

  it('each course has required fields', () => {
    for (const c of courses) {
      expect(c.slug).toBeTruthy()
      expect(c.title).toBeTruthy()
      expect(c.price).toBeGreaterThanOrEqual(0)
      expect(c.category).toBeTruthy()
      expect(c.instructor).toBeTruthy()
    }
  })

  it('getCourse returns correct course', () => {
    const c = getCourse('lap-trinh-web-zero-to-hero')
    expect(c).toBeDefined()
    expect(c?.title).toContain('Web')
  })

  it('getCourse returns undefined for unknown slug', () => {
    const c = getCourse('nonexistent')
    expect(c).toBeUndefined()
  })

  it('has categories defined', () => {
    expect(categories.length).toBeGreaterThan(0)
  })

  it('course prices are positive numbers', () => {
    for (const c of allCourses) {
      expect(c.price).toBeGreaterThan(0)
    }
  })
})
