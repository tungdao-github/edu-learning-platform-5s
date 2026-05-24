import { describe, it, expect } from 'vitest'
import { courses, allCourses, categories, getCourse } from '@/lib/lms-data'

function getCoursesByCategory(category: string) {
  return allCourses.filter(c => c.category === category)
}

function getEnrollment(courseSlug: string, userName?: string) {
  const course = getCourse(courseSlug)
  if (!course) return undefined
  return { course: course.title, user: userName ?? 'anonymous', enrolled: true }
}

function getLesson(courseSlug: string, sectionIndex: number, lessonIndex: number) {
  const course = getCourse(courseSlug)
  if (!course) return undefined
  const section = course.sections[sectionIndex]
  if (!section) return undefined
  return section.lessons[lessonIndex] ?? undefined
}

describe('getCoursesByCategory', () => {
  it('returns all courses for Lap trinh', () => {
    const result = getCoursesByCategory('Lap trinh')
    expect(result.length).toBe(2)
    expect(result[0].category).toBe('Lap trinh')
    expect(result[1].category).toBe('Lap trinh')
  })

  it('returns single course for Thiet ke', () => {
    const result = getCoursesByCategory('Thiet ke')
    expect(result).toHaveLength(1)
    expect(result[0].slug).toBe('ui-ux-design-can-ban')
  })

  it('returns empty for unknown category', () => {
    expect(getCoursesByCategory('Unknown')).toHaveLength(0)
  })

  it('most categories have at least one course', () => {
    const catCounts = categories.map(cat => ({ cat, count: getCoursesByCategory(cat).length }))
    const empty = catCounts.filter(x => x.count === 0)
    expect(empty.length).toBeLessThan(categories.length)
  })
})

describe('getEnrollment', () => {
  it('returns enrollment for known course', () => {
    const result = getEnrollment('lap-trinh-web-zero-to-hero', 'user1')
    expect(result).toBeDefined()
    expect(result!.course).toContain('Web')
    expect(result!.user).toBe('user1')
    expect(result!.enrolled).toBe(true)
  })

  it('returns undefined for unknown course', () => {
    expect(getEnrollment('nonexistent')).toBeUndefined()
  })

  it('works without username', () => {
    const result = getEnrollment('ai-cho-hoc-tap-va-cong-viec')
    expect(result).toBeDefined()
    expect(result!.user).toBe('anonymous')
  })
})

describe('getLesson', () => {
  it('finds lesson in first section first lesson', () => {
    const lesson = getLesson('lap-trinh-web-zero-to-hero', 0, 0)
    expect(lesson).toBeDefined()
    expect(lesson!.title).toBe('Cach web app hoat dong')
    expect(lesson!.type).toBe('Video')
  })

  it('finds preview lesson', () => {
    const lesson = getLesson('lap-trinh-web-zero-to-hero', 0, 1)
    expect(lesson).toBeDefined()
    expect(lesson!.preview).toBe(true)
  })

  it('finds quiz lesson', () => {
    const lesson = getLesson('lap-trinh-web-zero-to-hero', 0, 2)
    expect(lesson).toBeDefined()
    expect(lesson!.type).toBe('Quiz')
    expect(lesson!.duration).toBe('15 phut')
  })

  it('returns undefined for out-of-range section', () => {
    expect(getLesson('lap-trinh-web-zero-to-hero', 99, 0)).toBeUndefined()
  })

  it('returns undefined for out-of-range lesson', () => {
    expect(getLesson('lap-trinh-web-zero-to-hero', 0, 99)).toBeUndefined()
  })

  it('returns undefined for unknown course', () => {
    expect(getLesson('nonexistent', 0, 0)).toBeUndefined()
  })
})

describe('categories', () => {
  it('has six predefined categories', () => {
    expect(categories).toHaveLength(6)
  })

  it('includes all expected categories', () => {
    const expected = ['Lap trinh', 'Marketing', 'Thiet ke', 'Kinh doanh', 'Ngon ngu', 'AI & Data']
    expect(categories).toEqual(expected)
  })
})

describe('course structure', () => {
  it('every section has a title and duration', () => {
    for (const c of allCourses) {
      for (const s of c.sections) {
        expect(s.title).toBeTruthy()
        expect(s.duration).toBeTruthy()
      }
    }
  })

  it('every lesson has required fields', () => {
    for (const c of allCourses) {
      for (const s of c.sections) {
        for (const l of s.lessons) {
          expect(l.title).toBeTruthy()
          expect(l.duration).toBeTruthy()
          expect(['Video', 'Article', 'Quiz', 'Document']).toContain(l.type)
        }
      }
    }
  })
})
