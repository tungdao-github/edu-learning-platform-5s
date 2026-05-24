import { describe, it, expect } from 'vitest'
import { allCourses, categories, getCourse } from '@/lib/lms-data'

function filterByCategory(courses: typeof allCourses, category: string) {
  return courses.filter(c => c.category === category)
}

function sortByPrice(courses: typeof allCourses, asc: boolean) {
  return [...courses].sort((a, b) => asc ? a.price - b.price : b.price - a.price)
}

function paginate<T>(items: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize
  return items.slice(start, start + pageSize)
}

function toCardProps(course: (typeof allCourses)[number]) {
  return {
    title: course.title,
    slug: course.slug,
    price: course.price,
    badge: course.badge,
    level: course.level,
    rating: course.rating,
    students: course.students,
    duration: course.duration,
    image: course.image,
    tagline: course.tagline,
  }
}

describe('filterByCategory', () => {
  it('filters courses to only matching category', () => {
    const result = filterByCategory(allCourses, 'Lap trinh')
    expect(result.length).toBe(2)
    expect(result.every(c => c.category === 'Lap trinh')).toBe(true)
  })

  it('returns empty array for unmatched category', () => {
    const result = filterByCategory(allCourses, 'Unknown')
    expect(result).toHaveLength(0)
  })
})

describe('sortByPrice', () => {
  it('sorts courses ascending by price', () => {
    const sorted = sortByPrice(allCourses, true)
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].price).toBeGreaterThanOrEqual(sorted[i - 1].price)
    }
  })

  it('sorts courses descending by price', () => {
    const sorted = sortByPrice(allCourses, false)
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i - 1].price).toBeGreaterThanOrEqual(sorted[i].price)
    }
  })
})

describe('paginate', () => {
  it('returns first page with expected count', () => {
    const result = paginate(allCourses, 1, 3)
    expect(result).toHaveLength(3)
    expect(result[0].slug).toBe(allCourses[0].slug)
  })

  it('returns second page correctly', () => {
    const result = paginate(allCourses, 2, 3)
    expect(result).toHaveLength(3)
    expect(result[0].slug).toBe(allCourses[3].slug)
  })

  it('last page may have fewer items', () => {
    const result = paginate(allCourses, 3, 3)
    expect(result).toHaveLength(1)
  })

  it('returns empty for page beyond range', () => {
    const result = paginate(allCourses, 10, 3)
    expect(result).toHaveLength(0)
  })
})

describe('toCardProps', () => {
  it('transforms course into card props', () => {
    const course = getCourse('lap-trinh-web-zero-to-hero')!
    const card = toCardProps(course)
    expect(card.title).toBe('Lap trinh Web tu Zero den Hero')
    expect(card.slug).toBe('lap-trinh-web-zero-to-hero')
    expect(card.price).toBe(599000)
    expect(card.badge).toBe('Bestseller')
    expect(card.rating).toBe(4.8)
  })

  it('card contains expected keys', () => {
    const course = allCourses[0]
    const card = toCardProps(course)
    const keys = Object.keys(card)
    expect(keys).toContain('title')
    expect(keys).toContain('slug')
    expect(keys).toContain('price')
    expect(keys).toContain('image')
  })
})
