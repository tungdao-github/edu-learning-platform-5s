# UI/UX Design Reference - Giao Diện Mẫu

Tài liệu này tham chiếu từ giao diện mẫu LMS trong folder `stitch_smart_course_lms_platform (3)`.
Chúng ta sẽ sử dụng **design pattern** từ mẫu nhưng **logic hệ thống** theo template Next.js + .NET.

## Color System (Material Design 3)

### Primary Colors
- **Primary Blue:** `#004ac6` - Main brand color
- **Primary Container:** `#2563eb` - Container backgrounds
- **Primary Fixed:** `#dbe1ff` - Light backgrounds for fixed elements
- **On Primary:** `#ffffff` - Text/icons on primary backgrounds

### Secondary Colors (Teal/Green)
- **Secondary:** `#006a61` - Secondary actions
- **Secondary Container:** `#86f2e4` - Light secondary backgrounds
- **Secondary Fixed:** `#89f5e7` - Fixed element backgrounds
- **Secondary Fixed Dim:** `#6bd8cb` - Dimmed secondary

### Tertiary Colors (Orange/Brown)
- **Tertiary:** `#784b00` - Accent color
- **Tertiary Container:** `#996100` - Container for tertiary
- **Tertiary Fixed:** `#ffddb8` - Light tertiary backgrounds
- **Tertiary Fixed Dim:** `#ffb95f` - Dimmed tertiary

### Neutral Colors
- **Surface:** `#f8f9ff` - Main background
- **Surface Bright:** `#f8f9ff` - Brightest surface
- **Surface Dim:** `#cbdbf5` - Dimmed surface
- **Surface Variant:** `#d3e4fe` - Alternative surface
- **Outline:** `#737686` - Borders, dividers
- **Outline Variant:** `#c3c6d7` - Light borders

### Background & Containers
- **Background:** `#f8f9ff`
- **Surface Container:** `#e5eeff`
- **Surface Container Low:** `#eff4ff`
- **Surface Container High:** `#dce9ff`
- **Surface Container Highest:** `#d3e4fe`
- **Surface Container Lowest:** `#ffffff`

### Text Colors
- **On Surface:** `#0b1c30` - Primary text
- **On Surface Variant:** `#434655` - Secondary text
- **On Background:** `#0b1c30` - Background text

### Error State
- **Error:** `#ba1a1a` - Error text
- **Error Container:** `#ffdad6` - Error backgrounds
- **On Error Container:** `#93000a` - Text on error

## Typography System

### Font Families
- **Headlines:** Inter (700 weight)
- **Body:** Inter (400-600 weight)
- **Labels:** JetBrains Mono (500 weight)

### Font Sizes
- **Headline XL:** 32px line-height 40px (bold)
- **Headline LG:** 32px line-height 40px (bold)
- **Headline LG Mobile:** 28px line-height 36px (bold)
- **Headline MD:** 24px+ (bold)
- **Body LG:** 18px line-height 28px
- **Body MD:** 16px line-height 24px
- **Body SM:** 14px line-height 20px
- **Label MD:** 14px line-height 16px (Mono, 500)
- **Label SM:** 12px line-height 16px (Mono, 500)

## Spacing System

- **xs:** 4px - Minimal spacing
- **sm:** 8px - Small gaps
- **base:** 4px - Base unit
- **md:** 16px - Medium spacing
- **lg:** 24px - Large spacing
- **xl:** 32px - Extra large
- **xxl:** 48px - Double extra large
- **margin-mobile:** 16px - Mobile margins
- **gutter:** 24px - Content gutters
- **container-max:** 1280px - Max container width

## Border Radius

- **DEFAULT:** 0.25rem (4px) - Default rounded corners
- **lg:** 0.5rem (8px) - Large corners
- **xl:** 0.75rem (12px) - Extra large
- **full:** 9999px - Fully rounded (circles)

## Key Page Components & Layouts

### 1. **Home Page** (`home_page`)
**Purpose:** Landing page với:
- Navigation bar (sticky top)
- Hero section dengan call-to-action
- Feature highlights (cards grid)
- Popular courses (carousel)
- Testimonials
- Footer

**Layout Pattern:**
```
[Navigation]
[Hero Section - Full width]
[Feature Cards - 3-4 columns]
[Popular Courses - Carousel]
[Testimonials - Slider]
[Footer]
```

**Key Elements:**
- Large headlines (32-40px)
- Call-to-action buttons (Primary/Secondary)
- Course cards with images
- Rating/review badges
- Instructor avatars

### 2. **Course Catalog** (`course_catalog`, `course_discovery`)
**Purpose:** Danh sách khóa học với filter & search

**Layout Pattern:**
```
[Search & Filters Sidebar] | [Course Grid]
                            | [3-4 columns responsive]
```

**Filters:**
- Category dropdown
- Price range slider
- Level (Beginner, Intermediate, Advanced)
- Rating filter
- Search bar with autocomplete
- Sort by (popularity, newest, price)

**Card Components:**
- Course image/thumbnail
- Course title
- Instructor name + avatar
- Rating (stars + count)
- Price
- Enrollment count
- Quick view / "Enroll Now" buttons

### 3. **Course Details** (`course_details`)
**Purpose:** Trang chi tiết khóa học

**Layout Pattern:**
```
[Hero - Full width course banner]
[Title, Instructor, Rating, Price - Sticky on right]
[Course Description]
[Curriculum - Accordion]
[Reviews - Tabbed]
[Instructor Info]
```

**Key Sections:**
- Course hero image (1200x400 suggested)
- Course title + price (sticky sidebar)
- Instructor card (photo, name, rating, follow button)
- Star rating + review count
- "Enroll Now" CTA (sticky)
- Course description with formatting
- Learning objectives (bullet list)
- Curriculum with expandable lessons
- Course requirements
- Related courses carousel

### 4. **Learning Interface** (`learning_interface`)
**Purpose:** Giao diện học tập chính

**Layout Pattern:**
```
[Top Navigation - Progress & Course Info]
[Video Player (Left 2/3)] | [Lessons Panel (Right 1/3)]
                          | [Current Lesson: Resources]
[Bottom - Course Navigation]
```

**Key Components:**
- Responsive video player
- Video controls (play, pause, speed, fullscreen, subtitles)
- Progress bar with timestamps
- Notes panel alongside video
- Course outline/lessons sidebar (collapsible)
- Current lesson details
- Lesson resources (downloads, links)
- Quiz/assignments section
- Next lesson navigation
- Breadcrumb navigation

### 5. **Student Dashboard** (`student_dashboard_mobile`, etc.)
**Purpose:** Học viên xem khóa học, tiến độ, chứng chỉ

**Layout Pattern:**
```
[Header - Greeting + Search]
[Quick Stats - Cards (4 items)]
- Courses in progress
- Completed courses
- Total hours learned
- Certificates earned

[My Courses - Grid/List View]
[Recommended Courses - Carousel]
[Achievements/Certificates - Grid]
[Activity Feed - Recent actions]
```

**Stats Cards:**
- Icon + number + label
- Color-coded by status

### 6. **Instructor Dashboard** (`instructor_dashboard`)
**Purpose:** Giảng viên quản lý khóa học, thu nhập

**Layout Pattern:**
```
[Top Stats - 4 cards]
- Active courses
- Total students
- Monthly earnings
- Course reviews

[Recent Activity - Table/List]
[Course Performance - Chart]
[Student Messages - List]
```

### 7. **Admin Dashboard** (`admin_dashboard_*`)
**Purpose:** Quản trị viên quản lý toàn hệ thống

**Variations:**
- Overview (KPI dashboard)
- Course Analytics
- User Management
- Financial Reports
- System Logs
- System Configuration

**Layout Pattern:**
```
[Sidebar Navigation] | [Top Breadcrumb/Filters]
                     | [Main Content Area]
                     | [Large Charts/Tables]
```

**Key Components:**
- KPI cards (top metrics)
- Line/bar charts (Chart.js, Recharts style)
- Data tables with pagination
- Filter toolbars
- Export buttons (CSV, PDF)
- User management forms

### 8. **Quiz Interface** (`quiz_results_feedback`, `mobile_quiz_interface`)
**Purpose:** Bài kiểm tra, câu hỏi

**Layout Pattern:**
```
[Progress Bar - Current question / Total]
[Question + Options]
[Timer - Countdown]
[Navigation - Previous/Next]
```

**Question Types:**
- Multiple choice (radio buttons)
- Multiple select (checkboxes)
- Text input
- Drag & drop
- Code snippet input

**Results Page:**
```
[Score Display - Large]
[Pass/Fail Status + Message]
[Detailed Breakdown - by question]
[Review Answers Button]
[Retake Quiz / Continue Button]
```

### 9. **Checkout & Payment** (`checkout_payment`, `payment_success`)
**Purpose:** Quy trình thanh toán

**Layout Pattern:**
```
[Progress Steps - 1. Cart, 2. Shipping, 3. Payment, 4. Confirm]

Cart Review:
- Course items with prices
- Promo code input
- Total price calculation

Shipping (if applicable):
- Address form
- Shipping method selection

Payment:
- Payment method tabs (Card, MoMo, VNPay, etc.)
- Secure payment form

Confirmation:
- Order number
- Receipt
- Download invoice
- "Start Learning" CTA
```

### 10. **User Profile** (`student_profile_overview`, `instructor_profile_management`)
**Purpose:** Quản lý tài khoản cá nhân

**Layout Pattern:**
```
[Profile Header - Avatar, Name, Bio]
[Tabs - Overview, Settings, Certificates, Activity]

Overview:
- User stats
- Recent activity
- Achievements

Settings:
- Personal info form
- Security settings
- Email preferences
- Privacy settings

Certificates:
- List of earned certificates
- Download option
- Share on social

Activity:
- Learning history
- Recent actions timeline
```

### 11. **Blog/Articles** (`blog_article_detail`, `blog_news_overview`)
**Purpose:** Tin tức, bài viết

**Layout Pattern:**
```
[Navigation + Search]
[Article Hero Image]
[Article Meta - Author, Date, Read time]
[Article Content - Rich text]
[Related Articles - Grid]
[Comments Section]
```

## Responsive Design Breakpoints

Using Tailwind defaults:
- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md, lg)
- **Desktop:** 1024px+ (xl, 2xl)

### Mobile Specific Pages
- `*_mobile` versions exist for key pages
- Bottom navigation (mobile app style)
- Full-width layouts
- Stacked cards instead of grids
- Hamburger menu for navigation

## Common UI Patterns

### 1. Cards
```
[Image/Icon]
[Title]
[Description]
[Metadata - badges, counts]
[CTA - Button/Link]
```

### 2. Buttons
- **Primary:** Blue background, white text (main actions)
- **Secondary:** Light background, primary text (alternative)
- **Outline:** Border only (tertiary actions)
- **Icon Buttons:** Just icon with hover state

### 3. Forms
- Label above input
- Help text below
- Error messages in red (error color)
- Required indicator (*)
- Inline validation
- CTA button at bottom

### 4. Navigation
- Horizontal top nav with logo
- User menu dropdown (avatar)
- Breadcrumb for context
- Mobile: Hamburger menu + bottom nav

### 5. Modals/Dialogs
- Semi-transparent backdrop
- Centered modal with close button
- Max width typically ~500-600px
- Scrollable content
- Action buttons at bottom

### 6. Notifications/Alerts
- Toast notifications (bottom right)
- Success (green), Error (red), Warning (orange), Info (blue)
- Auto-dismiss after 5 seconds
- Close button option

### 7. Data Tables
- Header row (sticky)
- Striped rows (alternate colors)
- Pagination at bottom
- Sort indicators on headers
- Inline actions (edit, delete)
- Bulk actions with checkboxes

### 8. Carousels/Sliders
- Prev/Next arrow buttons
- Dot indicators
- Auto-scroll option
- Touch-friendly on mobile
- 3-4 items visible on desktop, 1-2 on mobile

## Implementation Strategy

### Phase 1: Foundation
✅ Set up Tailwind CSS config with color system
✅ Create Typography system
✅ Build reusable button, card, form components

### Phase 2: Layouts
- Create page layouts (home, courses, dashboard)
- Implement navigation patterns
- Build responsive grid system

### Phase 3: Complex Components
- Course catalog with filters
- Learning interface with video player
- Dashboard with charts
- Quiz interface

### Phase 4: Mobile Optimization
- Responsive design for all pages
- Mobile-specific navigation
- Touch-friendly interactions
- Mobile performance optimization

## Tools & Libraries Used in Mẫu

- **Tailwind CSS:** Styling framework
- **Material Design Icons:** Icon library
- **Inter Font:** Headlines & body text
- **JetBrains Mono:** Code/labels
- **Material Symbols:** Google icons

## Notes

- Color system sử dụng Material Design 3 semantics
- Spacing & sizing scales được chuẩn hóa
- All components are responsive-first
- Dark mode support enabled (via `darkMode: "class"`)
- Container queries enabled for advanced responsive behavior
