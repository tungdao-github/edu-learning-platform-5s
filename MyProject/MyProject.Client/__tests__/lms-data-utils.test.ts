import { describe, it, expect } from 'vitest'
import { formatVnd, allCourses } from '@/lib/lms-data'

describe('lms-data utils', () => {
  it('formatVnd formats number correctly', () => {
    const result = formatVnd(599000)
    expect(result).toContain('599')
    expect(result).toContain('000')
  })

  it('all courses have unique slugs', () => {
    const slugs = allCourses.map(c => c.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('all courses have valid price', () => {
    for (const c of allCourses) {
      expect(c.price).toBeGreaterThan(0)
    }
  })

  it('all courses have sections with lessons', () => {
    for (const c of allCourses) {
      expect(c.sections.length).toBeGreaterThan(0)
      for (const section of c.sections) {
        expect(section.lessons.length).toBeGreaterThan(0)
      }
    }
  })

  it('all courses have outcomes', () => {
    for (const c of allCourses) {
      expect(c.outcomes.length).toBeGreaterThan(0)
    }
  })
})
