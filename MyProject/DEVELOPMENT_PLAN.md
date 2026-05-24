# Development Plan - Nền Tảng Học Trực Tuyến LMS

## Tổng Quan Công Việc

**Mục tiêu:** Xây dựng LMS Platform đầy đủ theo template Next.js + .NET 10, tham khảo UI/UX từ mẫu.

**Timeline:** Theo từng phase, mỗi phase ~2 tuần

---

## PHASE 1: Setup & Database (Week 1-2)

### 1.1 Database Schema & OrmLite Migrations
- [ ] Tạo Course model + migration
- [ ] Tạo Enrollment model + migration
- [ ] Tạo Lesson model + migration
- [ ] Tạo Quiz model + migration
- [ ] Tạo Payment model + migration
- [ ] Tạo Review/Rating model + migration
- [ ] Tạo Certificate model + migration
- [ ] Tạo Progress tracking model + migration
- [ ] Seed initial data (categories, sample courses)

### 1.2 DTOs & ServiceStack Configuration
- [ ] Create Course DTOs (Query, Create, Update, Delete)
- [ ] Create Enrollment DTOs
- [ ] Create Lesson DTOs
- [ ] Create Quiz DTOs
- [ ] Create Payment DTOs
- [ ] Create Review DTOs
- [ ] Create Certificate DTOs
- [ ] Create Progress DTOs
- [ ] Update Configure.AutoQuery.cs với audit events
- [ ] Update Configure.Db.cs để seed sample data

### 1.3 TypeScript DTO Generation
- [ ] Run `npm run dtos` để generate TypeScript DTOs
- [ ] Verify all DTOs exported correctly
- [ ] Test API responses in browser dev tools

**Deliverables:** 
- ✅ Working database with all tables
- ✅ ServiceStack APIs callable from frontend
- ✅ TypeScript DTOs synced with backend

---

## PHASE 2: Authentication & User Management (Week 2-3)

### 2.1 User Roles & Permissions
- [ ] Configure ASP.NET Core Identity roles
  - [ ] Student role
  - [ ] Instructor role
  - [ ] Admin role
  - [ ] Moderator role
- [ ] Update Configure.Auth.cs với roles
- [ ] Add role-based authorization to APIs

### 2.2 Student Features
- [ ] DTO: GetUserProfile, UpdateUserProfile
- [ ] Service: UserServices - profile CRUD
- [ ] DTO: GetMyEnrollments, QueryMyEnrollments
- [ ] Service: EnrollmentServices - list student's courses

### 2.3 Instructor Features
- [ ] DTO: GetInstructorProfile
- [ ] Service: Get instructor stats (students, revenue)
- [ ] Verify instructor role for course creation

### 2.4 Admin Features
- [ ] DTO: QueryUsers, UpdateUserRole
- [ ] Service: AdminServices - user management
- [ ] Admin authorization checks

**Deliverables:**
- ✅ Multi-role authentication working
- ✅ Protected APIs by role
- ✅ User profiles functional

---

## PHASE 3: Core Learning Features (Week 3-4)

### 3.1 Course Management
- [ ] DTO: QueryCourses (with filters)
- [ ] DTO: GetCourse (full details)
- [ ] DTO: CreateCourse (instructor only)
- [ ] DTO: UpdateCourse
- [ ] DTO: DeleteCourse
- [ ] Service: CourseServices - full CRUD
- [ ] Add category filtering
- [ ] Add search functionality
- [ ] Add rating/review queries

### 3.2 Course Content (Lessons)
- [ ] DTO: CreateLesson
- [ ] DTO: UpdateLesson  
- [ ] DTO: GetLesson (with resources)
- [ ] DTO: QueryLessons (course lessons)
- [ ] Service: LessonServices
- [ ] Add lesson ordering
- [ ] Add prerequisites support

### 3.3 Enrollment System
- [ ] DTO: CreateEnrollment
- [ ] DTO: GetEnrollment
- [ ] DTO: QueryMyEnrollments (student view)
- [ ] DTO: QueryCourseEnrollments (instructor view)
- [ ] Service: EnrollmentServices
- [ ] Track enrollment status (enrolled, in-progress, completed)
- [ ] Automatic email on enrollment

### 3.4 Progress Tracking
- [ ] DTO: RecordProgress (lesson watched percentage)
- [ ] DTO: GetProgress (student progress)
- [ ] DTO: GetCourseProgress
- [ ] Service: ProgressServices
- [ ] Calculate overall course progress
- [ ] Mark lesson/course as completed

**Deliverables:**
- ✅ Instructors can create & manage courses
- ✅ Students can browse & enroll in courses
- ✅ Progress tracking working
- ✅ Course content organized

---

## PHASE 4: Frontend - Homepage & Course Discovery (Week 4-5)

### 4.1 Page Structure
- [ ] Create `app/(public)/page.tsx` - Homepage
- [ ] Create `app/(public)/courses/page.tsx` - Course catalog
- [ ] Create `app/(public)/courses/[id]/page.tsx` - Course details
- [ ] Create `app/(public)/search/page.tsx` - Search results

### 4.2 Homepage
- [ ] Navigation bar with search
- [ ] Hero section with CTA
- [ ] Featured courses carousel
- [ ] Popular courses grid
- [ ] Testimonials section
- [ ] Footer with links

### 4.3 Course Catalog
- [ ] Course grid (responsive 3-4 columns)
- [ ] Sidebar filters
  - [ ] Category filter
  - [ ] Price range slider
  - [ ] Level filter
  - [ ] Rating filter
  - [ ] Search input
- [ ] Sort options (popularity, newest, price)
- [ ] Pagination
- [ ] Course cards with:
  - [ ] Image thumbnail
  - [ ] Title & instructor
  - [ ] Rating + review count
  - [ ] Price
  - [ ] Enrollment count
  - [ ] "View Details" / "Enroll Now" buttons

### 4.4 Course Details Page
- [ ] Course header (image, title, price, instructor)
- [ ] Course description & objectives
- [ ] Instructor card with bio
- [ ] Course curriculum (expandable lessons)
- [ ] Reviews section
- [ ] Related courses carousel
- [ ] "Enroll Now" CTA button (sticky)
- [ ] Share course buttons

### 4.5 Components to Create
- [ ] CourseCard component
- [ ] CourseFilter component
- [ ] PriceRangeSlider component
- [ ] StarRating component
- [ ] ReviewCard component
- [ ] CurriculumItem component
- [ ] InstructorCard component

**Deliverables:**
- ✅ Homepage with course discovery
- ✅ Fully functional course search & filters
- ✅ Beautiful course detail pages
- ✅ Responsive on all devices

---

## PHASE 5: Frontend - Learning Interface (Week 5-6)

### 5.1 Student Dashboard
- [ ] Create `app/(student)/dashboard/page.tsx`
- [ ] Stats cards (enrolled courses, completed, hours)
- [ ] My Courses section (grid/list)
- [ ] Recently viewed courses
- [ ] Recommended courses carousel
- [ ] Quick access to in-progress courses

### 5.2 Learning Interface
- [ ] Create `app/(student)/learn/[enrollmentId]/page.tsx`
- [ ] Two-column layout (video left, content right)
- [ ] Video player with:
  - [ ] Play/pause controls
  - [ ] Progress bar
  - [ ] Speed selector (0.5x, 1x, 1.5x, 2x)
  - [ ] Volume control
  - [ ] Fullscreen option
  - [ ] Subtitle/CC option (if available)
- [ ] Course outline/lessons sidebar
  - [ ] List all lessons
  - [ ] Highlight current lesson
  - [ ] Show completion status
  - [ ] Click to jump to lesson
- [ ] Current lesson details
  - [ ] Lesson title & description
  - [ ] Resources (downloadable files)
  - [ ] Discussion/Q&A section
- [ ] Progress tracking
  - [ ] Automatic mark watched when 90% watched
  - [ ] Save watched position
- [ ] Course navigation
  - [ ] Previous/Next lesson buttons
  - [ ] Course progress bar

### 5.3 Quiz Interface
- [ ] Create quiz component
- [ ] Display questions one-by-one or all
- [ ] Timer support (if applicable)
- [ ] Different question types:
  - [ ] Multiple choice
  - [ ] Multiple select
  - [ ] Short answer
- [ ] Results page with:
  - [ ] Score display
  - [ ] Pass/Fail status
  - [ ] Detailed breakdown per question
  - [ ] Retake option

### 5.4 Assignment/Submission
- [ ] Assignment details card
- [ ] File upload for submission
- [ ] Submission history
- [ ] Feedback from instructor

### 5.5 Components to Create
- [ ] VideoPlayer component
- [ ] CourseSidebar component
- [ ] LessonContent component
- [ ] QuizQuestion component
- [ ] QuizResults component
- [ ] ProgressBar component
- [ ] StudentDashboard component

**Deliverables:**
- ✅ Full learning interface working
- ✅ Video playback & progress tracking
- ✅ Quiz functionality
- ✅ Student dashboard polished

---

## PHASE 6: Frontend - Instructor & Admin Dashboards (Week 6-7)

### 6.1 Instructor Dashboard
- [ ] Create `app/(instructor)/dashboard/page.tsx`
- [ ] Stats cards
  - [ ] Active courses count
  - [ ] Total students
  - [ ] Monthly revenue
  - [ ] Course ratings
- [ ] Recent activity feed
- [ ] Top performing courses chart
- [ ] Student messages list

### 6.2 Instructor Course Management
- [ ] Create `app/(instructor)/courses/page.tsx` - List courses
- [ ] Create `app/(instructor)/courses/new/page.tsx` - Create course
- [ ] Create `app/(instructor)/courses/[id]/edit/page.tsx` - Edit course
- [ ] Course form
  - [ ] Title, description
  - [ ] Category selection
  - [ ] Price
  - [ ] Thumbnail upload
  - [ ] Course level
- [ ] Lesson builder
  - [ ] Add/edit lessons
  - [ ] Upload video
  - [ ] Add resources
  - [ ] Reorder lessons (drag & drop)
- [ ] Quiz builder
  - [ ] Create quizzes
  - [ ] Add questions
  - [ ] Set correct answers
  - [ ] Configure point values

### 6.3 Admin Dashboard
- [ ] Create `app/(admin)/dashboard/page.tsx`
- [ ] KPI cards
  - [ ] Total users
  - [ ] Total courses
  - [ ] Total revenue
  - [ ] Monthly active users
- [ ] Charts
  - [ ] Revenue trend (line chart)
  - [ ] Enrollment trend
  - [ ] User growth
  - [ ] Top courses
- [ ] Recent activities

### 6.4 Admin Management Pages
- [ ] Create `app/(admin)/users/page.tsx` - User management
  - [ ] User list table
  - [ ] Search/filter users
  - [ ] Block/unblock user
  - [ ] Edit user role
  - [ ] User detail modal
  
- [ ] Create `app/(admin)/courses/page.tsx` - Course moderation
  - [ ] Pending courses list
  - [ ] Approve/reject courses
  - [ ] Edit course details
  - [ ] Remove courses
  
- [ ] Create `app/(admin)/reports/page.tsx` - Reports
  - [ ] Revenue report
  - [ ] Enrollment report
  - [ ] User activity report
  - [ ] Export to CSV/PDF
  
- [ ] Create `app/(admin)/settings/page.tsx` - System configuration
  - [ ] General settings (site name, logo)
  - [ ] Payment gateway config
  - [ ] Email settings
  - [ ] Branding/theme customization
  - [ ] Commission rates for affiliate

### 6.5 Components to Create
- [ ] InstructorDashboard component
- [ ] CourseForm component
- [ ] LessonBuilder component
- [ ] QuizBuilder component
- [ ] AdminDashboard component
- [ ] UserManagement component
- [ ] AnalyticsChart component
- [ ] DataTable component with pagination

**Deliverables:**
- ✅ Instructor course management fully functional
- ✅ Admin dashboard with analytics
- ✅ User & content moderation system
- ✅ System configuration interface

---

## PHASE 7: Payments & Enrollment (Week 7-8)

### 7.1 Shopping Cart
- [ ] Create cart context/store
- [ ] Cart service (add, remove, update quantity)
- [ ] Cart persistence (localStorage)
- [ ] Mini cart in header
- [ ] Full cart page `app/(student)/cart/page.tsx`

### 7.2 Checkout Process
- [ ] Create `app/(student)/checkout/page.tsx`
- [ ] Progress steps (Cart → Shipping → Payment → Confirm)
- [ ] Order summary
- [ ] Promo code input
- [ ] Total price calculation

### 7.3 Payment Integration
- [ ] DTO: ProcessPayment, PaymentCallback
- [ ] Service: PaymentServices
- [ ] MoMo integration
- [ ] VNPay integration
- [ ] Payment status tracking
- [ ] Payment webhook handling

### 7.4 Order Management
- [ ] Create `app/(student)/orders/page.tsx` - Order history
- [ ] DTO: QueryOrders, GetOrder
- [ ] Service: OrderServices
- [ ] Order details page
- [ ] Invoice download (PDF)
- [ ] Order status tracking

### 7.5 Automatic Enrollment
- [ ] Auto-enroll student after successful payment
- [ ] Send confirmation email with course link
- [ ] Send invoice email

**DTOs Needed:**
```csharp
// PaymentServices.cs
public class CreatePayment : IReturn<CreatePaymentResponse>
public class ProcessPaymentCallback : IReturnVoid
public class QueryOrders : QueryDb<Order>
public class GetOrder : IReturn<OrderResponse>
```

**Deliverables:**
- ✅ Shopping cart fully functional
- ✅ Payment processing working
- ✅ Automatic enrollment on payment
- ✅ Invoice generation

---

## PHASE 8: Reviews, Ratings & Social Features (Week 8-9)

### 8.1 Course Reviews & Ratings
- [ ] DTO: CreateReview, UpdateReview, DeleteReview
- [ ] DTO: QueryReviews, GetCourseReviews
- [ ] Service: ReviewServices
- [ ] 5-star rating system
- [ ] Review text with rich editor
- [ ] Helpful/unhelpful voting
- [ ] Admin moderation of reviews

### 8.2 Q&A & Discussion Forum
- [ ] DTO: CreateQuestion, AnswerQuestion
- [ ] DTO: QueryLessonQuestions
- [ ] Service: QuestionServices
- [ ] Question list per lesson
- [ ] Mark correct answer
- [ ] Instructor replies highlighted
- [ ] Upvote/downvote answers

### 8.3 Frontend Components
- [ ] ReviewForm component
- [ ] ReviewCard component
- [ ] RatingDistribution component
- [ ] QuestionList component
- [ ] QuestionCard component
- [ ] AnswerCard component

**Deliverables:**
- ✅ Full review/rating system
- ✅ Course Q&A forum
- ✅ Instructor engagement features

---

## PHASE 9: Certificates & Achievements (Week 9-10)

### 9.1 Certificate Generation
- [ ] DTO: IssueCertificate, GetCertificate
- [ ] Service: CertificateServices
- [ ] Auto-issue on course completion
- [ ] Certificate template with HTML/CSS
- [ ] PDF generation (use library like puppeteer or server-side)

### 9.2 Certificate Display
- [ ] Create `app/(student)/certificates/page.tsx`
- [ ] Certificate gallery
- [ ] Certificate preview/details
- [ ] Download certificate PDF
- [ ] Share certificate (LinkedIn, Twitter, etc.)
- [ ] Certificate verification URL

### 9.3 Achievements/Badges
- [ ] Achievements database table
- [ ] Badge types (100% completion, streak, etc.)
- [ ] Auto-award badges
- [ ] Display badges on profile
- [ ] Share achievements on social

**Deliverables:**
- ✅ Certificate generation & download
- ✅ Certificate sharing
- ✅ Achievement/badge system

---

## PHASE 10: Advanced Features (Week 10-11)

### 10.1 Analytics & Reports
- [ ] Student analytics dashboard
  - [ ] Time spent per course
  - [ ] Learning streak
  - [ ] Progress chart
- [ ] Instructor analytics
  - [ ] Student engagement metrics
  - [ ] Course performance
  - [ ] Revenue analytics
- [ ] Admin analytics (already in admin dashboard)

### 10.2 Notifications
- [ ] DTO: CreateNotification, MarkAsRead
- [ ] Service: NotificationServices
- [ ] Email notifications
- [ ] In-app notifications (bell icon)
- [ ] Notification center page
- [ ] Push notifications (optional)

### 10.3 Search Optimization
- [ ] Full-text search on courses
- [ ] Search suggestions/autocomplete
- [ ] Search filters improvements
- [ ] SEO optimization

### 10.4 Wishlist/Bookmarks
- [ ] DTO: AddToWishlist, RemoveFromWishlist
- [ ] DTO: QueryWishlist
- [ ] Service: WishlistServices
- [ ] Wishlist page

**Deliverables:**
- ✅ Advanced analytics
- ✅ Notification system
- ✅ Wishlist feature
- ✅ Improved search

---

## PHASE 11: Admin Features & Content Management (Week 11-12)

### 11.1 Content Moderation
- [ ] Review pending courses
- [ ] Approve/reject courses
- [ ] Remove inappropriate reviews
- [ ] Flag inappropriate comments

### 11.2 User Management
- [ ] Suspend/delete users
- [ ] View user activity logs
- [ ] Email users (newsletters, announcements)
- [ ] Import users (CSV)

### 11.3 System Configuration
- [ ] Site branding (logo, colors)
- [ ] Email templates
- [ ] Commission rates
- [ ] Course categories management
- [ ] Payment gateway credentials
- [ ] SEO settings

### 11.4 Reports & Exports
- [ ] Revenue reports (monthly, yearly)
- [ ] User reports
- [ ] Course performance reports
- [ ] Export to CSV/Excel
- [ ] Scheduled email reports

**Deliverables:**
- ✅ Complete admin control panel
- ✅ Content moderation workflow
- ✅ System configuration page
- ✅ Advanced reporting

---

## PHASE 12: Optimization & Polish (Week 12-13)

### 12.1 Performance Optimization
- [ ] Lazy load course images
- [ ] Optimize video player
- [ ] Database query optimization
- [ ] API response caching
- [ ] Frontend bundle optimization

### 12.2 Mobile Optimization
- [ ] Test all pages on mobile
- [ ] Responsive adjustments
- [ ] Touch-friendly interactions
- [ ] Mobile navigation improvements

### 12.3 SEO & Analytics
- [ ] Sitemap generation
- [ ] Meta tags for all pages
- [ ] Open Graph tags
- [ ] Google Analytics integration
- [ ] Search console setup

### 12.4 Security
- [ ] CSRF protection
- [ ] Rate limiting on APIs
- [ ] Input validation & sanitization
- [ ] SQL injection prevention
- [ ] XSS protection

### 12.5 Testing
- [ ] Unit tests for services
- [ ] Integration tests for APIs
- [ ] E2E tests for critical flows
- [ ] Performance testing
- [ ] Load testing

**Deliverables:**
- ✅ High-performance platform
- ✅ Mobile-optimized
- ✅ SEO-ready
- ✅ Secure & tested

---

## PHASE 13: Deployment & Launch (Week 13)

### 13.1 Deployment Setup
- [ ] Docker containerization
- [ ] Database migration to production
- [ ] Environment configuration
- [ ] SSL certificate setup
- [ ] CI/CD pipeline (GitHub Actions)

### 13.2 Pre-Launch Checklist
- [ ] Load testing passed
- [ ] Security audit completed
- [ ] SEO verified
- [ ] Analytics configured
- [ ] Support email set up
- [ ] Terms of service & privacy policy

### 13.3 Launch
- [ ] Deploy to production
- [ ] Monitor for errors
- [ ] Prepare launch announcement
- [ ] Marketing push

**Deliverables:**
- ✅ Live production platform
- ✅ Fully tested & optimized
- ✅ Ready for users

---

## Technology Stack Summary

### Backend
- **.NET 10** with ServiceStack
- **OrmLite** for app data
- **Entity Framework Core** for Identity
- **SQLite** (dev) / **SQL Server** (prod)
- **C#** service implementations

### Frontend
- **Next.js 15** (React 19)
- **TypeScript**
- **Tailwind CSS** with Material Design 3
- **ShadcnUI** / **@servicestack/react** components
- **Zustand** or **Context API** for state
- **React Query** for data fetching

### DevOps
- **Docker** for containerization
- **GitHub Actions** for CI/CD
- **Kamal** for deployment
- **AWS S3** or **Azure Blob** for file storage (optional)

### Integrations
- **MoMo API** for payments
- **VNPay** for payments
- **SMTP** for email
- **OpenAI API** for AI features (future)
- **YouTube API** if hosting videos (optional)

---

## Key Metrics & Success Criteria

- [ ] All CRUD operations working
- [ ] APIs returning correct data
- [ ] Frontend pages loading < 2s
- [ ] Mobile responsive on all devices
- [ ] Payment processing working
- [ ] Email notifications sent
- [ ] 95%+ test coverage on services
- [ ] Platform handles 1000+ concurrent users

---

## Notes & Considerations

1. **UI/UX Reference:** Follow Material Design 3 from `stitch_smart_course_lms_platform` folder
2. **Database:** Start with SQLite, migrate to SQL Server for production
3. **Payments:** Test with MoMo/VNPay sandbox first
4. **Video Storage:** Consider using external CDN (AWS S3, Cloudinary, etc.)
5. **Scalability:** Designed for growth with proper indexing & caching
6. **Accessibility:** Follow WCAG 2.1 AA standards
7. **Localization:** Prepare for multi-language support (currently Vietnamese)

---

## Status Tracking

Use this checklist to track progress:
- [ ] Phase 1: 0%
- [ ] Phase 2: 0%
- [ ] Phase 3: 0%
- [ ] Phase 4: 0%
- [ ] Phase 5: 0%
- [ ] Phase 6: 0%
- [ ] Phase 7: 0%
- [ ] Phase 8: 0%
- [ ] Phase 9: 0%
- [ ] Phase 10: 0%
- [ ] Phase 11: 0%
- [ ] Phase 12: 0%
- [ ] Phase 13: 0%

**Overall:** 0% ✅
