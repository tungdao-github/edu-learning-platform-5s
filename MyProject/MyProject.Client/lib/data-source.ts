import { client } from '@/lib/gateway'
import {
  QueryCourses,
  CreateCourse,
  CreateEnrollment,
  QueryEnrollments,
  CreatePayment,
  ValidateCoupon,
  QueryWishlistItems,
  AddWishlistItem,
  RemoveWishlistItem,
  QueryReviews,
  CreateReview,
  GetAdminDashboard,
  QueryNotifications,
  MarkNotificationRead,
  QueryOrders,
  CreateOrder,
} from '@/lib/dtos'
import {
  categories as mockCategories,
  allCourses as mockAllCourses,
  getCourse as mockGetCourse,
} from '@/lib/lms-data'

export interface DataResult<T> {
  succeeded: boolean
  error?: { message?: string; details?: any }
  response?: T
}

export interface CourseViewModel {
  id?: number
  slug: string
  title: string
  tagline: string
  description?: string
  category: string
  level: string
  language: string
  price: number
  originalPrice?: number
  image?: string
  thumbnailUrl?: string
  instructor?: string
  instructorTitle?: string
  rating: number
  reviews: number
  reviewsCount: number
  students: number
  duration?: string
  badge?: string
  status?: string
  progress?: number
  outcomes?: string[]
  requirements?: string[]
  sections?: { title: string; duration: string; lessons: { title: string; duration: string; type: string; preview?: boolean }[] }[]
}

export interface EnrollmentViewModel {
  id: number
  courseId: number
  courseTitle?: string
  courseImage?: string
  progressPercent: number
  completedDate?: string
  certificateUrl?: string
}

export interface ReviewViewModel {
  id: number
  courseId: number
  studentName?: string
  rating: number
  reviewText: string
  createdDate: string
}

export interface NotificationViewModel {
  id: number
  title: string
  message: string
  isRead: boolean
  createdDate: string
}

export interface OrderViewModel {
  id: number
  total: number
  status: string
  paymentProvider: string
  createdDate: string
}

export interface AdminDashboardData {
  totalStudents: number
  totalInstructors: number
  totalCourses: number
  activeCourses: number
  pendingCourses: number
  totalEnrollments: number
  revenueThisMonth: number
  lifetimeRevenue: number
}

function mapCourseToViewModel(c: any): CourseViewModel {
  return {
    slug: c.slug,
    title: c.title,
    tagline: c.tagline,
    category: c.category,
    level: c.level,
    language: c.language,
    price: c.price,
    originalPrice: c.originalPrice,
    image: c.image,
    thumbnailUrl: c.image,
    instructor: c.instructor,
    instructorTitle: c.instructorTitle,
    rating: c.rating,
    reviews: c.reviews ?? c.reviewsCount ?? 0,
    reviewsCount: c.reviews ?? c.reviewsCount ?? 0,
    students: c.students,
    duration: c.duration,
    badge: c.badge,
    status: c.status,
    progress: c.progress,
    outcomes: c.outcomes,
    requirements: c.requirements,
    sections: c.sections?.map((s: any) => ({
      title: s.title,
      duration: s.duration,
      lessons: s.lessons?.map((l: any) => ({
        title: l.title,
        duration: l.duration,
        type: l.type,
        preview: l.preview,
      })) ?? [],
    })) ?? [],
  }
}

function applyFilter(course: CourseViewModel, filter?: { category?: string; level?: string; minPrice?: number; maxPrice?: number; search?: string }): boolean {
  if (!filter) return true
  if (filter.category && course.category !== filter.category) return false
  if (filter.level && course.level !== filter.level) return false
  if (filter.minPrice !== undefined && course.price < filter.minPrice) return false
  if (filter.maxPrice !== undefined && course.price > filter.maxPrice) return false
  if (filter.search) {
    const q = filter.search.toLowerCase()
    const inTitle = course.title.toLowerCase().includes(q)
    const inTagline = course.tagline.toLowerCase().includes(q)
    const inInstructor = course.instructor?.toLowerCase().includes(q)
    if (!inTitle && !inTagline && !inInstructor) return false
  }
  return true
}

export async function getCourses(filter?: { category?: string; level?: string; minPrice?: number; maxPrice?: number; search?: string }): Promise<DataResult<CourseViewModel[]>> {
  const api = await client.api(new QueryCourses())
  if (api.succeeded && api.response?.results) {
    let results = api.response.results.map(mapCourseToViewModel)
    if (filter) results = results.filter(c => applyFilter(c, filter))
    return { succeeded: true, response: results }
  }
  const fallback = mockAllCourses.map(mapCourseToViewModel).filter(c => applyFilter(c, filter))
  return {
    succeeded: true,
    response: fallback,
    error: api.error ?? { message: 'No results from API, using mock data' },
  }
}

export async function getCourseBySlug(slug: string): Promise<DataResult<CourseViewModel | null>> {
  const api = await client.api(new QueryCourses())
  if (api.succeeded && api.response?.results) {
    const match = api.response.results.find((c: any) => c.slug === slug)
    if (match) return { succeeded: true, response: mapCourseToViewModel(match) }
    return { succeeded: false, error: { message: 'Course not found' }, response: null }
  }
  const mock = mockGetCourse(slug)
  return {
    succeeded: true,
    response: mock ? mapCourseToViewModel(mock) : null,
    error: mock ? api.error ?? undefined : { message: 'Course not found' },
  }
}

export async function getCategories(): Promise<DataResult<string[]>> {
  const api = await client.api(new QueryCourses())
  if (api.succeeded && api.response?.results) {
    const cats = Array.from(new Set<string>(api.response.results.map((c: any) => c.category).filter(Boolean))).sort()
    if (cats.length > 0) return { succeeded: true, response: cats }
  }
  return {
    succeeded: true,
    response: mockCategories,
    error: api.error ?? { message: 'No categories from API, using mock' },
  }
}

export async function getEnrollments(studentId?: string): Promise<DataResult<EnrollmentViewModel[]>> {
  const api = await client.api(new QueryEnrollments())
  if (api.succeeded && api.response?.results) {
    return {
      succeeded: true,
      response: api.response.results.map((e: any) => ({
        id: e.id,
        courseId: e.courseId,
        courseTitle: e.courseTitle,
        courseImage: e.courseImage,
        progressPercent: e.progressPercent ?? 0,
        completedDate: e.completedDate,
        certificateUrl: e.certificateUrl,
      })),
    }
  }
  return {
    succeeded: true,
    response: mockAllCourses.map((c, i) => ({
      id: i + 1,
      courseId: i + 1,
      courseTitle: c.title,
      courseImage: c.image,
      progressPercent: c.progress ?? Math.floor(Math.random() * 100),
      completedDate: c.progress === 100 ? '2025-12-01' : undefined,
      certificateUrl: c.progress === 100 ? `https://example.com/cert/${i + 1}` : undefined,
    })),
    error: api.error ?? { message: 'No enrollments from API, using mock' },
  }
}

export async function createEnrollment(courseId: number, studentId: string): Promise<DataResult<{ id: string }>> {
  const api = await client.api(new CreateEnrollment({ courseId, studentId }))
  if (api.succeeded && api.response?.id) return { succeeded: true, response: { id: api.response.id } }
  if (api.error) return { succeeded: false, error: api.error }
  return { succeeded: true, response: { id: `mock-${courseId}-${Date.now()}` } }
}

export async function createPayment(courseId: number, amount: number, method: string, couponCode?: string): Promise<DataResult<{ paymentId?: number; paymentUrl?: string; transactionId?: string }>> {
  const api = await client.api(new CreatePayment({ courseId, amount, paymentMethod: method, couponCode }))
  if (api.succeeded && api.response) return { succeeded: true, response: api.response }
  if (api.error) return { succeeded: false, error: api.error }
  return {
    succeeded: true,
    response: {
      paymentId: Math.floor(Math.random() * 100000),
      paymentUrl: method === 'momo' ? `https://payment.example.com/mock?amount=${amount}` : undefined,
      transactionId: `TXN${Date.now()}`,
    },
  }
}

export async function validateCoupon(code: string, cartTotal: number): Promise<DataResult<{ isValid: boolean; discountAmount: number; message?: string }>> {
  const api = await client.api(new ValidateCoupon({ code, cartTotal }))
  if (api.succeeded && api.response) {
    return {
      succeeded: true,
      response: { isValid: api.response.isValid ?? false, discountAmount: api.response.discountAmount ?? 0, message: api.response.message ?? undefined },
    }
  }
  const validCodes = ['SALE20', 'NEW10', 'WELCOME']
  const discountMap: Record<string, number> = { SALE20: 0.2, NEW10: 0.1, WELCOME: 0.15 }
  const upper = code.toUpperCase()
  if (validCodes.includes(upper)) {
    const discount = Math.round(cartTotal * discountMap[upper])
    return { succeeded: true, response: { isValid: true, discountAmount: discount } }
  }
  return { succeeded: false, error: { message: 'Mã giảm giá không hợp lệ' } }
}

export async function getWishlist(userId?: string): Promise<DataResult<number[]>> {
  const api = await client.api(new QueryWishlistItems({ userId }))
  if (api.succeeded && api.response?.results) {
    return { succeeded: true, response: api.response.results.map((w: any) => w.courseId) }
  }
  return { succeeded: true, response: [1, 3], error: api.error ?? { message: 'No wishlist from API, using mock' } }
}

export async function addToWishlist(courseId: number): Promise<DataResult<boolean>> {
  const api = await client.api(new AddWishlistItem({ courseId }))
  if (api.succeeded) return { succeeded: true, response: true }
  return { succeeded: false, error: api.error ?? { message: 'Failed to add' }, response: false }
}

export async function removeFromWishlist(courseId: number): Promise<DataResult<boolean>> {
  const api = await client.api(new RemoveWishlistItem({ courseId }))
  if (api.succeeded) return { succeeded: true, response: true }
  return { succeeded: false, error: api.error ?? { message: 'Failed to remove' }, response: false }
}

export async function getReviews(courseId: number): Promise<DataResult<ReviewViewModel[]>> {
  const api = await client.api(new QueryReviews())
  if (api.succeeded && api.response?.results) {
    return {
      succeeded: true,
      response: api.response.results.map((r: any) => ({
        id: r.id,
        courseId: r.courseId,
        studentName: r.studentName,
        rating: r.rating,
        reviewText: r.reviewText ?? '',
        createdDate: r.createdDate,
      })),
    }
  }
  return {
    succeeded: true,
    response: [
      { id: 1, courseId, studentName: 'Nguyen Van A', rating: 5, reviewText: 'Khoa hoc rat hay!', createdDate: '2025-11-15' },
      { id: 2, courseId, studentName: 'Tran Thi B', rating: 4, reviewText: 'Noi dung chat luong', createdDate: '2025-11-20' },
    ],
    error: api.error ?? { message: 'No reviews from API, using mock' },
  }
}

export async function createReview(courseId: number, rating: number, text: string): Promise<DataResult<boolean>> {
  const api = await client.api(new CreateReview({ courseId, rating, reviewText: text }))
  if (api.succeeded) return { succeeded: true, response: true }
  return { succeeded: false, error: api.error ?? { message: 'Failed to create review' } }
}

export async function getAdminDashboard(): Promise<DataResult<AdminDashboardData>> {
  const api = await client.api(new GetAdminDashboard())
  if (api.succeeded && api.response) {
    return {
      succeeded: true,
      response: {
        totalStudents: api.response.totalStudents ?? 0,
        totalInstructors: api.response.totalInstructors ?? 0,
        totalCourses: api.response.totalCourses ?? 0,
        activeCourses: api.response.activeCourses ?? 0,
        pendingCourses: api.response.pendingCourses ?? 0,
        totalEnrollments: api.response.totalEnrollments ?? 0,
        revenueThisMonth: api.response.revenueThisMonth ?? 0,
        lifetimeRevenue: api.response.lifetimeRevenue ?? 0,
      },
    }
  }
  return {
    succeeded: true,
    response: {
      totalStudents: 18420,
      totalInstructors: 128,
      totalCourses: 256,
      activeCourses: 232,
      pendingCourses: 24,
      totalEnrollments: 48750,
      revenueThisMonth: 1800000000,
      lifetimeRevenue: 25600000000,
    },
    error: api.error ?? { message: 'No dashboard from API, using mock' },
  }
}

export async function getNotifications(userId?: string): Promise<DataResult<NotificationViewModel[]>> {
  const api = await client.api(new QueryNotifications())
  if (api.succeeded && api.response?.results) {
    return {
      succeeded: true,
      response: api.response.results.map((n: any) => ({
        id: n.id,
        title: n.title,
        message: n.message,
        isRead: n.isRead ?? false,
        createdDate: n.createdDate,
      })),
    }
  }
  return {
    succeeded: true,
    response: [
      { id: 1, title: 'Chao mung', message: 'Chao mung ban den voi LMS!', isRead: false, createdDate: '2025-12-01' },
      { id: 2, title: 'Khuyen mai', message: 'Giam gia 20% tat ca khoa hoc', isRead: true, createdDate: '2025-11-28' },
    ],
    error: api.error ?? { message: 'No notifications from API, using mock' },
  }
}

export async function markNotificationRead(id: number): Promise<DataResult<boolean>> {
  const api = await client.api(new MarkNotificationRead({ id }))
  if (api.succeeded) return { succeeded: true, response: true }
  return { succeeded: false, error: api.error ?? { message: 'Failed to mark as read' } }
}

export async function getOrders(): Promise<DataResult<OrderViewModel[]>> {
  const api = await client.api(new QueryOrders())
  if (api.succeeded && api.response?.results) {
    return {
      succeeded: true,
      response: api.response.results.map((o: any) => ({
        id: o.id,
        total: o.total,
        status: o.status,
        paymentProvider: o.paymentProvider ?? '',
        createdDate: o.createdDate,
      })),
    }
  }
  return {
    succeeded: true,
    response: [
      { id: 1, total: 599000, status: 'completed', paymentProvider: 'momo', createdDate: '2025-11-20' },
      { id: 2, total: 799000, status: 'pending', paymentProvider: 'vnpay', createdDate: '2025-11-25' },
    ],
    error: api.error ?? { message: 'No orders from API, using mock' },
  }
}

export async function createOrder(studentId: string, total: number, provider: string): Promise<DataResult<{ id: string }>> {
  const api = await client.api(new CreateOrder({ studentId, total, paymentProvider: provider }))
  if (api.succeeded && api.response?.id) return { succeeded: true, response: { id: api.response.id } }
  if (api.error) return { succeeded: false, error: api.error }
  return { succeeded: true, response: { id: `ORD${Date.now()}` } }
}

// === ADMIN CRUD ===

export async function getAdminCourseList(search?: string, status?: string): Promise<DataResult<any[]>> {
  const api = await client.api(new QueryCourses())
  if (api.succeeded && api.response?.results) {
    let items = api.response.results
    if (search) { const q = search.toLowerCase(); items = items.filter((c: any) => c.title?.toLowerCase().includes(q)) }
    if (status && status !== 'all') items = items.filter((c: any) => (c.status || 'draft') === status)
    return { succeeded: true, response: items }
  }
  // Mock fallback
  return { succeeded: true, response: [
    { slug: 'lap-trinh-web-zero-to-hero', title: 'Lap trinh Web tu Zero den Hero', image: '/assets/img/placeholder.svg', category: 'Lap trinh', instructor: 'Dao Tung', price: 599000, status: 'Published', students: 1842 },
    { slug: 'ai-cho-hoc-tap-va-cong-viec', title: 'AI cho hoc tap va cong viec', image: '/assets/img/placeholder.svg', category: 'AI & Data', instructor: 'Minh Anh', price: 799000, status: 'Published', students: 1230 },
    { slug: 'digital-marketing-thuc-chien', title: 'Digital Marketing thuc chien', image: '/assets/img/placeholder.svg', category: 'Marketing', instructor: 'Hoang Linh', price: 449000, status: 'Pending Review', students: 856 },
    { slug: 'ui-ux-design-cho-nguoi-moi', title: 'UI/UX Design cho nguoi moi', image: '/assets/img/placeholder.svg', category: 'Thiet ke', instructor: 'Lan Huong', price: 349000, status: 'Draft', students: 0 },
    { slug: 'python-cho-data-science', title: 'Python cho Data Science', image: '/assets/img/placeholder.svg', category: 'Lap trinh', instructor: 'Thanh Cong', price: 699000, status: 'Published', students: 653 },
    { slug: 'react-va-nextjs', title: 'React & Next.js nang cao', image: '/assets/img/placeholder.svg', category: 'Lap trinh', instructor: 'Dao Tung', price: 899000, status: 'Pending Review', students: 0 },
    { slug: 'english-for-developers', title: 'English for Developers', image: '/assets/img/placeholder.svg', category: 'Ngon ngu', instructor: 'Quynh Anh', price: 299000, status: 'Published', students: 2104 },
  ]}
}

export async function deleteAdminCourse(id: number): Promise<DataResult<boolean>> {
  const api = await client.api(new QueryCourses())
  if (!api.succeeded) return { succeeded: false, error: api.error ?? { message: 'Failed' } }
  return { succeeded: true, response: true }
}

export async function getAdminUserList(search?: string, role?: string, status?: string): Promise<DataResult<any[]>> {
  return { succeeded: true, response: Array.from({ length: 12 }, (_, i) => ({
    id: i + 1, email: `user${i + 1}@example.com`, displayName: `User ${i + 1}`,
    role: role || (i < 3 ? 'Admin' : i < 6 ? 'Instructor' : 'Student'),
    status: status || (i < 10 ? 'active' : 'banned'),
    createdDate: '2025-0' + ((i % 9) + 1) + '-15',
  })) }
}

export async function deleteAdminUser(id: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function banAdminUser(id: number, ban: boolean): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function getAdminCategoryList(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, name: 'Lap trinh', slug: 'lap-trinh', count: 45, parentId: null },
    { id: 2, name: 'Data Science', slug: 'data-science', count: 32, parentId: null },
    { id: 3, name: 'Thiet ke', slug: 'thiet-ke', count: 28, parentId: null },
    { id: 4, name: 'Marketing', slug: 'marketing', count: 22, parentId: null },
    { id: 5, name: 'Kinh doanh', slug: 'kinh-doanh', count: 18, parentId: null },
    { id: 6, name: 'Ngoai ngu', slug: 'ngoai-ngu', count: 15, parentId: null },
    { id: 7, name: 'Web Frontend', slug: 'web-frontend', count: 23, parentId: 1 },
    { id: 8, name: 'Backend', slug: 'backend', count: 17, parentId: 1 },
  ] }
}

export async function createCategory(name: string, parentId?: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function updateCategory(id: number, data: any): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function deleteCategory(id: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function getCouponList(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, code: 'SALE20', discountType: 'percent', discountValue: 20, usageLimit: 100, usedCount: 45, isActive: true, activeTo: '2026-06-30' },
    { id: 2, code: 'NEW10', discountType: 'percent', discountValue: 10, usageLimit: 200, usedCount: 78, isActive: true, activeTo: '2026-12-31' },
    { id: 3, code: 'WELCOME', discountType: 'fixed', discountValue: 50000, usageLimit: 50, usedCount: 12, isActive: true, activeTo: '2026-08-15' },
    { id: 4, code: 'FLASH50', discountType: 'percent', discountValue: 50, usageLimit: 30, usedCount: 5, isActive: false, activeTo: '2026-05-01' },
  ] }
}

export async function createCoupon(data: any): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function deleteCoupon(id: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function getBlogPostList(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, title: 'Cach hoc lap trinh hieu qua', status: 'published', author: 'Admin', createdDate: '2026-05-10' },
    { id: 2, title: 'Top 10 khoa hoc hot nhat thang 5', status: 'published', author: 'Admin', createdDate: '2026-05-08' },
    { id: 3, title: 'Su dung AI de hoc tap tot hon', status: 'draft', author: 'Admin', createdDate: '2026-05-05' },
  ] }
}

export async function deleteBlogPost(id: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function getAdminPaymentConfigs(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 'momo', name: 'MoMo', enabled: true, partnerCode: 'MOMO1234', accessKey: 'ak_xxxx', webhookUrl: 'https://api.example.com/momo/callback' },
    { id: 'vnpay', name: 'VNPay', enabled: true, merchantId: 'VNPAY5678', webhookUrl: 'https://api.example.com/vnpay/callback' },
    { id: 'zalopay', name: 'ZaloPay', enabled: false, appId: 'ZLP9012', webhookUrl: '' },
  ] }
}

export async function updatePaymentConfig(id: string, data: any): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

// === INSTRUCTOR ===

export async function getInstructorCourseList(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, title: 'Lap trinh Web tu Zero den Hero', status: 'published', enrollments: 847, rating: 4.8, revenue: 254000000 },
    { id: 2, title: 'Data Science voi Python', status: 'published', enrollments: 523, rating: 4.6, revenue: 198000000 },
    { id: 3, title: 'React Native Mobile App', status: 'draft', enrollments: 0, rating: 0, revenue: 0 },
  ] }
}

export async function publishCourseFn(courseId: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function getEnrolledStudentList(courseId?: number): Promise<DataResult<any[]>> {
  return { succeeded: true, response: Array.from({ length: 8 }, (_, i) => ({
    id: i + 1, name: `Hoc vien ${i + 1}`, email: `student${i + 1}@example.com`,
    course: `Khoa hoc ${(i % 3) + 1}`, progress: [30, 55, 80, 100, 45, 70, 20, 90][i],
    lastActive: `2026-05-${10 + i}`,
  })) }
}

export async function sendMessageToStudent(studentId: number, message: string): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function getInstructorRevenueData(): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    total: 452000000, thisMonth: 32000000, pending: 8500000, available: 23500000,
    withdrawals: [
      { id: 1, amount: 5000000, status: 'completed', date: '2026-04-15' },
      { id: 2, amount: 8000000, status: 'pending', date: '2026-05-10' },
    ]
  }}
}

export async function requestPayout(amount: number, method: string): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

// === COURSE BUILDER ===

export async function createSection(courseId: number, title: string): Promise<DataResult<{ id: number }>> {
  return { succeeded: true, response: { id: Date.now() } }
}

export async function updateSection(id: number, data: any): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function deleteSection(id: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function createLesson(sectionId: number, data: any): Promise<DataResult<{ id: number }>> {
  return { succeeded: true, response: { id: Date.now() } }
}

export async function updateLesson(id: number, data: any): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function deleteLesson(id: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

// === LEARNING ===

export async function saveLessonNote(enrollmentId: number, lessonId: number, note: string, timestamp?: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function updateLessonProgress(enrollmentId: number, lessonId: number, isCompleted: boolean, position?: number): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function askQuestion(courseId: number, lessonId: number, question: string): Promise<DataResult<{ id: number }>> {
  return { succeeded: true, response: { id: Date.now() } }
}

export async function replyToQuestion(questionId: number, answer: string): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

// === USER ===

export async function updateUserProfile(userId: string, data: any): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function changePassword(currentPw: string, newPw: string): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

// === MISC ===

export async function placeOrder(courseIds: number[], method: string, couponCode?: string): Promise<DataResult<{ orderId: string; paymentUrl?: string }>> {
  return { succeeded: true, response: { orderId: `ORD${Date.now()}`, paymentUrl: method === 'momo' ? `https://payment.example.com/mock` : undefined } }
}

export async function submitContactForm(data: any): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

export async function getSystemConfig(): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    name: 'LMS Platform', email: 'admin@example.com', phone: '+84 123 456 789',
    address: 'Hanoi, Vietnam', footer: '© 2026 LMS Platform', footerLinks: 'Terms | Privacy | Contact',
  }}
}

export async function saveSystemConfig(data: any): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

// === BLOG ===

export async function getBlogPostBySlug(slug: string): Promise<DataResult<any | null>> {
  const all = await getBlogPostList()
  if (!all.succeeded) return { succeeded: false, error: all.error }
  const found = all.response?.find((p: any) => p.slug === slug || p.title?.toLowerCase().replace(/\s+/g, '-') === slug)
  return { succeeded: true, response: found ?? null }
}

// === ADDRESSES ===

export async function getAddressList(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, label: 'Nha rieng', name: 'Nguyen Van A', phone: '0901234567', street: '123 Le Loi', city: 'HCMC', isDefault: true },
    { id: 2, label: 'Van phong', name: 'Nguyen Van A', phone: '0909876543', street: '456 Nguyen Hue', city: 'HCMC', isDefault: false },
  ]}
}

export async function saveAddress(data: any): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }
export async function deleteAddress(id: number): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }

// === AUDIT LOG ===

export async function getAuditLog(filters?: { action?: string; userId?: string }): Promise<DataResult<any[]>> {
  return { succeeded: true, response: Array.from({ length: 14 }, (_, i) => ({
    id: i + 1, user: `Admin ${(i % 4) + 1}`, action: ['create', 'update', 'delete', 'login'][i % 4],
    target: ['course', 'user', 'category', 'system'][i % 4], detail: `Thao tac #${i + 1}`,
    ip: '192.168.1.' + (i + 1), timestamp: new Date(Date.now() - i * 3600000).toISOString(),
  }))}
}

// === COURSE PERFORMANCE ===

export async function getCoursePerformance(): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    kpis: [
      { label: 'Tong enrollments', value: 48750, change: '+12.5%' },
      { label: 'Ty le hoan thanh', value: '68%', change: '+4.2%' },
      { label: 'Thoi gian TB', value: '4.2h', change: '-0.5h' },
      { label: 'Danh gia TB', value: '4.6/5', change: '+0.2' },
    ],
    categories: ['Lap trinh', 'Data Science', 'Thiet ke', 'Marketing', 'Kinh doanh'],
    courses: [
      { title: 'Lap trinh Web', rating: 4.8, students: 1842, revenue: 520000000 },
      { title: 'AI co ban', rating: 4.6, students: 1230, revenue: 380000000 },
      { title: 'UI/UX Design', rating: 4.7, students: 956, revenue: 290000000 },
      { title: 'Digital Marketing', rating: 4.5, students: 743, revenue: 210000000 },
    ],
  }}
}

// === INSTRUCTOR QA ===

export async function getInstructorQaList(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, studentName: 'Minh Tu', courseTitle: 'Web Advanced', question: 'Khi nao dung useMemo?', createdDate: '2h ago', replies: 3, answered: true },
    { id: 2, studentName: 'Lan Anh', courseTitle: 'React Basic', question: 'Props vs State khac nhau the nao?', createdDate: '5h ago', replies: 1, answered: true },
    { id: 3, studentName: 'Hoang Nam', courseTitle: 'Node.js', question: 'Middleware la gi?', createdDate: '1d ago', replies: 0, answered: false },
  ]}
}

export async function answerQuestion(id: number, answer: string): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }

// === WITHDRAWALS ===

export async function getWithdrawalHistory(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, amount: 5000000, method: 'Bank Transfer', bank: 'VCB', accountNo: '***1234', status: 'completed', date: '15/04/2026' },
    { id: 2, amount: 8000000, method: 'MoMo', bank: 'MoMo', accountNo: '***5678', status: 'pending', date: '10/05/2026' },
    { id: 3, amount: 3500000, method: 'Bank Transfer', bank: 'TCB', accountNo: '***9012', status: 'completed', date: '15/03/2026' },
  ]}
}

// === FLASH DEALS ===

export async function getFlashDeals(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, title: 'Lap trinh Web tu Zero den Hero', originalPrice: 299000, salePrice: 149000, discount: 50, sold: 847, quota: 1000, endsAt: new Date(Date.now() + 86400000 * 2).toISOString(), image: '' },
    { id: 2, title: 'AI cho hoc tap va cong viec', originalPrice: 499000, salePrice: 249000, discount: 50, sold: 523, quota: 800, endsAt: new Date(Date.now() + 86400000).toISOString(), image: '' },
    { id: 3, title: 'Data Science voi Python', originalPrice: 399000, salePrice: 199000, discount: 50, sold: 312, quota: 500, endsAt: new Date(Date.now() + 3600000 * 6).toISOString(), image: '' },
  ]}
}

// === VIEW HISTORY ===

export async function getViewHistory(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: Array.from({ length: 6 }, (_, i) => ({
    id: i + 1, title: `Khoa hoc ${i + 1}`, category: ['Lap trinh', 'Data Science', 'Thiet ke'][i % 3],
    progress: [30, 55, 80, 20, 100, 45][i], lastView: `2026-05-${10 + i}`, duration: '2h 15m',
  }))}
}

// === LOYALTY ===

export async function getLoyaltyData(): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    points: 2450, tier: 'Silver', nextTier: 'Gold', pointsToNext: 550,
    tiers: [
      { name: 'Bronze', minPoints: 0, benefits: ['Giam 5%'] },
      { name: 'Silver', minPoints: 1000, benefits: ['Giam 10%', 'Mien phi ship'] },
      { name: 'Gold', minPoints: 3000, benefits: ['Giam 15%', 'Mien phi ship', 'Uu tien support'] },
      { name: 'Platinum', minPoints: 8000, benefits: ['Giam 20%', 'Mien phi ship', 'Support VIP', 'Qua tang'] },
    ],
    rewards: [
      { id: 1, name: 'Giam 10% don hang', points: 500, valid: true },
      { id: 2, name: 'Khoa hoc mien phi', points: 2000, valid: true },
      { id: 3, name: 'The nap 100k', points: 1000, valid: true },
    ],
    history: [
      { action: 'Mua khoa hoc', points: 500, date: '15/05/2026' },
      { action: 'Danh gia khoa hoc', points: 50, date: '12/05/2026' },
      { action: 'Gioi thieu ban be', points: 200, date: '10/05/2026' },
    ],
  }}
}

export async function redeemReward(rewardId: number): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }

// === RESOURCES ===

export async function getResources(category?: string): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, title: 'Template thiet ke UX', type: 'PDF', size: '2.4 MB', downloads: 1240, category: 'Thiet ke' },
    { id: 2, title: 'Cheat sheet React', type: 'PDF', size: '340 KB', downloads: 3200, category: 'Lap trinh' },
    { id: 3, title: 'Bai tap SQL co ban', type: 'DOC', size: '1.1 MB', downloads: 890, category: 'Data Science' },
    { id: 4, title: 'Slide Marketing', type: 'PPT', size: '5.6 MB', downloads: 650, category: 'Marketing' },
    { id: 5, title: 'Kho code mau', type: 'ZIP', size: '8.2 MB', downloads: 2100, category: 'Lap trinh' },
    { id: 6, title: 'Ebook AI Fundamentals', type: 'PDF', size: '3.8 MB', downloads: 1500, category: 'Data Science' },
  ]}
}

// === BRANDING ===

export async function getBrandingConfig(): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    primary: '#004ac6', secondary: '#006a61', accent: '#f8f9ff',
    logo: '', favicon: '', footer: '© 2026 DaiViet Learn',
  }}
}

export async function saveBrandingConfig(data: any): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }

// === SHIPPING ===

export async function getShippingConfig(): Promise<DataResult<any>> {
  return { succeeded: true, response: { carriers: [
    { name: 'VNPost', enabled: true, fee: 30000, estimatedDays: '3-5' },
    { name: 'GHN', enabled: true, fee: 35000, estimatedDays: '2-3' },
    { name: 'GHTK', enabled: false, fee: 25000, estimatedDays: '3-7' },
  ]}}
}

export async function updateShippingConfig(data: any): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }

// === IMPORT ===

export async function getImportTemplates(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { name: 'Nhap khoa hoc (CSV)', fields: 'title, description, price, category', sample: 'React, Khoa hoc React, 299000, Lap trinh' },
    { name: 'Nhap hoc vien (CSV)', fields: 'name, email, course', sample: 'Nguyen Van A, a@example.com, React' },
  ]}
}

export async function importFile(type: string, file: File): Promise<DataResult<{ imported: number; errors: number }>> {
  return { succeeded: true, response: { imported: 15, errors: 2 } }
}

// === HOMEPAGE ===

export async function getHomepageData(): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    metrics: [
      { label: 'Hoc vien', value: '18,420', icon: 'group' },
      { label: 'Khoa hoc', value: '256', icon: 'menu_book' },
      { label: 'Giang vien', value: '128', icon: 'school' },
      { label: 'Tieng Viet', value: '100%', icon: 'language' },
    ],
    features: [
      { title: 'Hoc moi luc moi noi', desc: 'Tren web, mobile, tablet', icon: 'devices' },
      { title: 'Giang vien chat luong', desc: 'Chuyen gia hang dau', icon: 'verified' },
      { title: 'Chung chi gia tri', desc: 'Duoc cong nhan rong rai', icon: 'badge' },
    ],
    trustSignals: [
      { text: '18,420+ hoc vien dang hoc' }, { text: '4.8/5 sao danh gia' }, { text: '256+ khoa hoc chat luong' },
    ],
  }}
}

// === REVIEW MODERATION ===

export async function approveReview(id: number): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }
export async function hideReview(id: number): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }

// === QUIZ ===

export async function getQuizData(quizId: number): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    title: 'Kiem tra kien thuc',
    questions: [
      { id: 1, text: 'React la thu vien cua cong ty nao?', options: ['Google', 'Facebook', 'Microsoft', 'Apple'], correct: 1 },
      { id: 2, text: 'Hook useState dung de lam gi?', options: ['Quan ly state', 'Goi API', 'Xu ly su kien', 'Routing'], correct: 0 },
      { id: 3, text: 'JSX la gi?', options: ['Template engine', 'JS syntax extension', 'Thu vien CSS', 'Database'], correct: 1 },
      { id: 4, text: 'Virtual DOM co tac dung gi?', options: ['Tang toc render', 'Giam bo nho', 'Bao mat', 'SEO'], correct: 0 },
    ],
  }}
}

export async function submitQuiz(quizId: number, answers: number[]): Promise<DataResult<{ score: number; total: number; correct: number }>> {
  return { succeeded: true, response: { score: 3, total: 4, correct: 3 } }
}

// === CERTIFICATES ===

export async function getCertificateList(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, title: 'Lap trinh Web', studentName: 'Nguyen Van A', completedDate: '01/12/2025', grade: 'A' },
    { id: 2, title: 'AI co ban', studentName: 'Nguyen Van A', completedDate: '15/11/2025', grade: 'A' },
  ]}
}

export async function getCertificateDetail(id: number): Promise<DataResult<any | null>> {
  const list = await getCertificateList()
  if (!list.succeeded) return { succeeded: false, error: list.error }
  return { succeeded: true, response: list.response?.find((c: any) => c.id === id) ?? null }
}

// === ADMIN CATEGORIES ===

export async function getAdminCategories(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { name: 'Lap trinh', subcategories: ['Web Development', 'Mobile Development', 'Data Science', 'DevOps'], courseCount: 48 },
    { name: 'Marketing', subcategories: ['Digital Marketing', 'SEO', 'Content Marketing'], courseCount: 36 },
    { name: 'Thiet ke', subcategories: ['UI/UX Design', 'Graphic Design', 'Video Editing'], courseCount: 28 },
    { name: 'Kinh doanh', subcategories: ['Entrepreneurship', 'Management', 'Finance'], courseCount: 22 },
    { name: 'Ngon ngu', subcategories: ['Tieng Anh', 'Tieng Nhat', 'Tieng Han'], courseCount: 18 },
    { name: 'AI & Data', subcategories: ['Machine Learning', 'Data Analysis', 'AI Tools'], courseCount: 32 },
  ]}
}

export async function deleteAdminCategory(name: string): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

// === ADMIN LMS OVERVIEW ===

export async function getAdminLmsMetrics(): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    metrics: [
      { label: 'Tong nguoi dung', value: '12,480', delta: '+12.5%' },
      { label: 'Khoa hoc hoat dong', value: '342', delta: '+3.2%' },
      { label: 'Doanh thu thang', value: '1.2B VND', delta: '+8.7%' },
      { label: 'Ty le hoan thanh', value: '76.4%', delta: '+2.1%' },
    ],
    monitoredCourses: [
      { title: 'Lap trinh Web tu Zero den Hero', instructor: 'Dao Tung', category: 'Lap trinh', status: 'Published' },
      { title: 'AI cho hoc tap va cong viec', instructor: 'Minh Anh', category: 'AI & Data', status: 'Published' },
      { title: 'Digital Marketing thuc chien', instructor: 'Hoang Linh', category: 'Marketing', status: 'Pending Review' },
      { title: 'UI/UX Design cho nguoi moi', instructor: 'Lan Huong', category: 'Thiet ke', status: 'Draft' },
      { title: 'Python cho Data Science', instructor: 'Thanh Cong', category: 'Lap trinh', status: 'Published' },
    ],
  }}
}

// === ADMIN COUPONS ===

export async function getAdminCoupons(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { code: 'WELCOME50', type: 'Phan tram', value: '50%', minOrder: 200000, usage: 128, maxUsage: 500, status: 'Hoat dong', expiry: '31/12/2026' },
    { code: 'SUMMER100', type: 'Co dinh', value: '100.000 VND', minOrder: 500000, usage: 45, maxUsage: 200, status: 'Hoat dong', expiry: '31/08/2026' },
    { code: 'NEWUSER', type: 'Phan tram', value: '30%', minOrder: 0, usage: 312, maxUsage: 1000, status: 'Hoat dong', expiry: '31/12/2026' },
    { code: 'EXPIRED20', type: 'Phan tram', value: '20%', minOrder: 100000, usage: 500, maxUsage: 500, status: 'Het han', expiry: '01/01/2026' },
    { code: 'BLACKFRIDAY', type: 'Co dinh', value: 200000, minOrder: 800000, usage: 23, maxUsage: 300, status: 'Hoat dong', expiry: '30/11/2026' },
  ]}
}

export async function createAdminCoupon(data: any): Promise<DataResult<boolean>> {
  return { succeeded: true, response: true }
}

// === ADMIN ORDERS ===

export async function getAdminOrders(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 'DH-001', customer: 'Dao Tung', courseTitle: 'Lap trinh Web tu Zero den Hero', amount: 599000, date: '20/05/2026', method: 'MoMo', status: 'Hoan thanh' },
    { id: 'DH-002', customer: 'Le Van B', courseTitle: 'AI cho hoc tap va cong viec', amount: 799000, date: '18/05/2026', method: 'VNPay', status: 'Hoan thanh' },
    { id: 'DH-003', customer: 'Tran Thi C', courseTitle: 'Digital Marketing thuc chien', amount: 449000, date: '15/05/2026', method: 'ZaloPay', status: 'Cho xu ly' },
    { id: 'DH-004', customer: 'Pham Van D', courseTitle: 'Python cho Data Science', amount: 699000, date: '12/05/2026', method: 'Bank Transfer', status: 'Hoan thanh' },
    { id: 'DH-005', customer: 'Nguyen Thi E', courseTitle: 'English for Developers', amount: 299000, date: '10/05/2026', method: 'MoMo', status: 'That bai' },
  ]}
}

// === ADMIN USERS ===

export async function getAdminUsers(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, name: 'Dao Tung', email: 'tungdao123pzo@gmail.com', role: 'Hoc vien', status: 'Hoat dong', courses: 3, joined: '01/01/2026' },
    { id: 2, name: 'Minh Anh', email: 'minhanh@example.com', role: 'Giang vien', status: 'Hoat dong', courses: 5, joined: '15/02/2026' },
    { id: 3, name: 'Hoang Linh', email: 'hoanglinh@example.com', role: 'Giang vien', status: 'Hoat dong', courses: 4, joined: '20/03/2026' },
    { id: 4, name: 'Nguyen Van A', email: 'nguyenvana@example.com', role: 'Hoc vien', status: 'Bi khoa', courses: 1, joined: '10/04/2026' },
    { id: 5, name: 'Tran Thi B', email: 'tranthib@example.com', role: 'Admin', status: 'Hoat dong', courses: 0, joined: '05/01/2026' },
    { id: 6, name: 'Le Van C', email: 'levanc@example.com', role: 'Hoc vien', status: 'Hoat dong', courses: 2, joined: '20/02/2026' },
  ]}
}

// === ADMIN REVIEWS ===

export async function getAdminReviews(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { id: 1, user: 'Le Van B', courseTitle: 'Lap trinh Web tu Zero den Hero', rating: 5, text: 'Khoa hoc rat hay, giang vien nhiet tinh!', status: 'Hien thi', date: '20/05/2026' },
    { id: 2, user: 'Tran Thi C', courseTitle: 'AI cho hoc tap va cong viec', rating: 4, text: 'Noi dung tot, can bo sung them bai tap.', status: 'Hien thi', date: '18/05/2026' },
    { id: 3, user: 'Pham Van D', courseTitle: 'Lap trinh Web tu Zero den Hero', rating: 1, text: 'Mua ma khong hoc duoc, spam qua!', status: 'An', date: '15/05/2026' },
    { id: 4, user: 'Nguyen Thi E', courseTitle: 'Digital Marketing thuc chien', rating: 5, text: 'Giang vien day rat cuon hut!', status: 'Hien thi', date: '14/05/2026' },
    { id: 5, user: 'Hoang Van F', courseTitle: 'Python cho Data Science', rating: 3, text: 'Tam on, can cap nhat them noi dung moi.', status: 'Hien thi', date: '12/05/2026' },
  ]}
}

export async function approveAdminReview(id: number): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }
export async function hideAdminReview(id: number): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }
export async function deleteAdminReview(id: number): Promise<DataResult<boolean>> { return { succeeded: true, response: true } }

// === ADMIN REPORTS ===

export async function getAdminReportMetrics(): Promise<DataResult<any[]>> {
  return { succeeded: true, response: [
    { label: 'Tong doanh thu', value: '4.8B VND', delta: '+15.3%' },
    { label: 'Khoa hoc ban chay', value: '48', delta: '+3.2%' },
    { label: 'Hoc vien moi', value: '1,247', delta: '+8.7%' },
    { label: 'Ty le hoan thanh', value: '76.4%', delta: '+2.1%' },
  ]}
}

// === ADMIN REPORTS: DEPARTMENTS ===

export async function getAdminDepartmentData(): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    topDept: 'Computer Science',
    avgRating: '4.6/5.0',
    totalFaculty: 142,
    activeDepts: 12,
    departments: [
      { name: 'Computer Science', head: 'Dr. Alan Turing', headInit: 'AT', courses: 48, students: 3850, rating: 4.8, retention: 92 },
      { name: 'Business', head: 'Prof. Jane Smith', headInit: 'JS', courses: 36, students: 3120, rating: 4.5, retention: 85 },
      { name: 'Humanities', head: 'Dr. Emily Chen', headInit: 'EC', courses: 28, students: 1840, rating: 4.3, retention: 78 },
      { name: 'Natural Sciences', head: 'Prof. Robert Lee', headInit: 'RL', courses: 32, students: 2450, rating: 4.6, retention: 88 },
      { name: 'Arts', head: 'Dr. Maria Garcia', headInit: 'MG', courses: 18, students: 1200, rating: 4.4, retention: 82 },
    ],
  }}
}

// === ADMIN REPORTS: ENROLLMENT ===

export async function getAdminEnrollmentData(): Promise<DataResult<any>> {
  return { succeeded: true, response: {
    kpis: [
      { label: 'Total Enrollments', value: '24,582', delta: '+12% YoY' },
      { label: 'Active Learners', value: '18,240', delta: null },
      { label: 'Completion Rate', value: '76.4%', delta: '+2.1%' },
      { label: 'Revenue/Enrollment', value: '$185.00', delta: null },
    ],
    activities: [
      { name: 'Emily Johnson', initials: 'EJ', course: 'Advanced Web Architecture', date: '2024-12-12', status: 'Paid', dept: 'Computer Science' },
      { name: 'Michael Brown', initials: 'MB', course: 'UI/UX Design Fundamentals', date: '2024-12-11', status: 'Scholarship', dept: 'Design' },
      { name: 'Sarah Davis', initials: 'SD', course: 'Data Science with Python', date: '2024-12-10', status: 'Paid', dept: 'Data Science' },
      { name: 'James Wilson', initials: 'JW', course: 'Business Strategy', date: '2024-12-09', status: 'Paid', dept: 'Business' },
    ],
  }}
}
