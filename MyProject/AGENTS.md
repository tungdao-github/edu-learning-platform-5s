# AGENTS.md - Hướng dẫn phát triển Nền tảng Học Trực Tuyến

Tệp này cung cấp hướng dẫn cho Claude Code (claude.ai/code) và các Agents khác khi làm việc với dự án này.

## Tổng Quan Dự Án

**Website học trực tuyến (LMS Platform)** - Kết nối giảng viên và học viên với hệ thống thanh toán tích hợp và AI hỗ trợ học tập.

**Stack công nghệ:**
- **Backend:** .NET 10 + ServiceStack + Entity Framework Core + OrmLite
- **Frontend:** React 19 + Next.js + Tailwind CSS
- **Database:** SQLite (development) / SQL Server (production)
- **Authentication:** ASP.NET Core Identity + ServiceStack Auth
- **Payment:** MoMo, VNPay, ZaloPay
- **AI Integration:** GPT-4, Gemini, Claude

**Mục tiêu kinh doanh:**
- 10,000 học viên trong năm đầu
- 1,000+ khóa học trên nền tảng
- Tỷ lệ hoàn thành khóa học: 60%
- Doanh thu từ phí khóa học, hoa hồng affiliate, nâng cấp tài khoản

## Các Đối Tượng Người Dùng (User Personas)

### A. Học Viên (Students)

**Người đi làm (25-35 tuổi):**
- Muốn nâng cao kỹ năng nghề nghiệp
- Thời gian linh hoạt, học vào tối/cuối tuần
- Cần chứng chỉ để thăng tiến
- Sẵn sàng trả tiền cho khóa học chất lượng

**Sinh viên (18-24 tuổi):**
- Học thêm kiến thức ngoài trường
- Ngân sách hạn chế, tìm khóa miễn phí/giảm giá
- Quan tâm đến xu hướng công nghệ mới
- Thích học từ các chuyên gia

**Học sinh (15-18 tuổi):**
- Ôn thi THPT, luyện thi đại học
- Cần giải bài tập chi tiết
- Phụ huynh thanh toán

### B. Giảng Viên (Instructors)

- Chuyên gia trong lĩnh vực
- Muốn kiếm thu nhập thụ động
- Cần công cụ dễ upload nội dung khóa học
- Theo dõi doanh thu và học viên
- Phân tích hiệu quả giảng dạy

### C. Quản Trị Viên (Admin)

- Quản lý toàn bộ hệ thống
- Duyệt khóa học và giảng viên
- Giải quyết tranh chấp
- Theo dõi doanh thu và thống kê

### D. Đối Tác/Affiliate

- Giới thiệu học viên để nhận hoa hồng
- Theo dõi hiệu quả marketing
- Nhận thanh toán hàng tháng

## Các Lệnh Phát Triển

### Khởi Động Development

```bash
# Khởi động cả máy chủ .NET và Vite dev server
dotnet watch

# Sau khi thay đổi C# DTOs, restart .NET rồi sinh DTOs TypeScript
cd MyProject.Client && npm run dtos
```

### Build & Deploy

```bash
# Build frontend (TypeScript + Vite)
cd MyProject.Client && npm run build

# Build backend (.NET)
dotnet build MyProject.sln

# Build Tailwind CSS cho Razor Pages
cd MyProject && npm run ui:build
```

### Testing

```bash
# Frontend tests (Vitest)
cd MyProject.Client && npm run test          # Watch mode
cd MyProject.Client && npm run test:ui       # UI mode
cd MyProject.Client && npm run test:run      # Single run

# Backend tests (NUnit)
dotnet test MyProject.sln
```

### Database Migrations

```bash
# Chạy tất cả migrations (EF Core + OrmLite)
cd MyProject && npm run migrate

# EF Core migrations (cho Identity tables)
dotnet ef migrations add MigrationName
dotnet ef database update

# Revert migration cuối cùng
cd MyProject && npm run revert:last

# Drop và chạy lại migration cuối cùng
cd MyProject && npm run rerun:last
```

### AutoQuery CRUD Development (sử dụng okai)

```bash
# Tạo AutoQuery CRUD feature mới với TypeScript data model
npx okai init Course

# Sinh C# AutoQuery APIs và migration từ .d.ts model
npx okai Course.d.ts

# Xóa AutoQuery feature và tất cả generated code
npx okai rm Course.d.ts
```

## Kiến Trúc Ứng Dụng

### Mô Hình Hybrid Development/Production

**Chế độ Development:**
- `dotnet watch` từ MyProject khởi động .NET (port 5001) và Next.js dev server (port 3000), truy cập via `https://localhost:5001`
- ASP.NET Core proxy requests tới Next.js dev server via `NodeProxy` (cấu hình trong [Program.cs](MyProject/Program.cs#L41))
- HMR enabled via WebSocket proxying sử dụng `MapNotFoundToNode`, `MapNextHmr`, `RunNodeProcess`, `MapFallbackToNode`

**Chế độ Production:**
- Next.js build React app tới `MyProject.Client/dist/`, copy tới `MyProject/wwwroot/` khi publish
- ASP.NET Core serve static files từ `wwwroot` - không cần Node.js
- Fallback tới `index.html` cho client-side routing

### Cấu Hình Startup Modular

AppHost sử dụng .NET's `IHostingStartup` pattern để chia configuration:

- [Configure.AppHost.cs](MyProject/Configure.AppHost.cs) - ServiceStack AppHost chính
- [Configure.Auth.cs](MyProject/Configure.Auth.cs) - ServiceStack AuthFeature + ASP.NET Core Identity
- [Configure.AutoQuery.cs](MyProject/Configure.AutoQuery.cs) - AutoQuery features và audit events
- [Configure.Db.cs](MyProject/Configure.Db.cs) - Database setup (OrmLite + EF Core)
- [Configure.Db.Migrations.cs](MyProject/Configure.Db.Migrations.cs) - Chạy migrations và tạo users ban đầu
- [Configure.BackgroundJobs.cs](MyProject/Configure.BackgroundJobs.cs) - Background job processing
- [Configure.HealthChecks.cs](MyProject/Configure.HealthChecks.cs) - Health monitoring endpoint

### Cấu Trúc Thư Mục

```
MyProject/                         # .NET Backend (host cả .NET và Next.js)
├── Configure.*.cs             # Modular startup configuration
├── Migrations/                # EF Core + OrmLite migrations
├── Pages/                     # Identity Auth Razor Pages
└── wwwroot/                   # Production static files

MyProject.Client/                  # React Frontend
├── app/                       # Next.js App Router pages
│   ├── (public)/              # Public routes (học viên, khám phá khóa học)
│   ├── (auth)/                # Auth routes (đăng nhập, đăng ký, quên mật khẩu)
│   ├── (student)/             # Student routes (bảng điều khiển, khóa học của tôi)
│   ├── (instructor)/          # Instructor routes (tạo khóa học, quản lý)
│   └── (admin)/               # Admin routes (quản lý toàn hệ thống)
├── components/                # React components
│   ├── courses/               # Course-related components
│   ├── payments/              # Payment components
│   ├── instructor/            # Instructor tools
│   ├── admin/                 # Admin components
│   └── shared/                # Shared components
├── lib/                       # Utilities
│   ├── dtos.ts                # Auto-generated DTOs
│   ├── gateway.ts             # ServiceStack JsonServiceClient
│   └── hooks/                 # Custom React hooks
├── styles/                    # Tailwind CSS styles
└── public/                    # Static assets

MyProject.ServiceModel/            # DTOs & API contracts
├── Auth/
│   ├── User.cs
│   ├── Login.cs
│   ├── Register.cs
│   └── PasswordReset.cs
├── Courses/
│   ├── Course.cs
│   ├── CreateCourse.cs
│   ├── UpdateCourse.cs
│   ├── QueryCourses.cs
│   ├── Lesson.cs
│   ├── Quiz.cs
│   └── Certificate.cs
├── Enrollments/
│   ├── Enrollment.cs
│   ├── CreateEnrollment.cs
│   ├── QueryEnrollments.cs
│   └── Progress.cs
├── Payments/
│   ├── Payment.cs
│   ├── CreatePayment.cs
│   ├── ProcessPayment.cs
│   └── PaymentCallback.cs
├── Users/
│   ├── UserProfile.cs
│   ├── UpdateProfile.cs
│   ├── Address.cs
│   └── UserRole.cs
├── Admin/
│   ├── Dashboard.cs
│   ├── Analytics.cs
│   ├── UserManagement.cs
│   └── Moderation.cs
├── api.d.ts                   # TypeScript schema
└── *.d.ts                     # TypeScript models cho okai

MyProject.ServiceInterface/        # Service implementations
├── Data/
│   ├── AppDbContext.cs        # EF Core DbContext
│   ├── ApplicationUser.cs      # Identity User
│   └── *.cs                   # Domain models
├── Auth/
│   ├── AuthServices.cs
│   ├── PasswordResetServices.cs
│   └── OAuthServices.cs
├── CourseServices.cs
├── EnrollmentServices.cs
├── PaymentServices.cs
├── InstructorServices.cs
├── AdminServices.cs
└── *Services.cs               # ServiceStack service implementations

MyProject.Tests/                   # .NET tests
├── Auth/
│   ├── LoginTests.cs
│   └── RegisterTests.cs
├── CourseTests.cs
├── PaymentTests.cs
└── IntegrationTests.cs
```

## Các Tính Năng Giao Diện Người Dùng (Client)

### I. Giao Diện Chung & Trải Nghiệm

1. **Trang chủ** - Giao diện linh hoạt, admin có thể thay đổi banner, nội dung
2. **Đa ngôn ngữ** - Hỗ trợ tiếng Việt, Anh, ...
3. **Chat hỗ trợ khách hàng** - Real-time support
4. **Responsive design** - Hoạt động tốt trên mọi thiết bị
5. **Xác thực an toàn:**
   - Đăng ký/Đăng nhập với email + mật khẩu
   - Xác thực email
   - Đăng nhập Google/Facebook OAuth
   - JWT Token-based authentication
   - Quên mật khẩu, đặt lại qua email

### II. Tìm Kiếm & Khám Phá Khóa Học

1. **Trang tìm kiếm nâng cao** - Lọc theo: giá, loại khóa học, level, thời lượng, rating
2. **Tìm kiếm bằng giọng nói** - Voice Search integration
3. **Gợi ý tự động** - Autocomplete khi gõ từ khóa
4. **Danh sách khóa học theo danh mục** - Với bộ lọc đầy đủ
5. **Lịch sử xem** - Theo dõi khóa học đã xem
6. **Khóa học được đề xuất** - AI recommendations

### III. Trang Chi Tiết & Tương Tác Khóa Học

1. **Trang chi tiết khóa học:**
   - Đánh giá sao (5-star rating)
   - Bình luận và thảo luận
   - Mô tả chi tiết
   - Thông tin giảng viên
   - Danh sách bài học
   - Yêu cầu tiên quyết

2. **Khóa học liên quan** - Gợi ý dựa trên nội dung
3. **Đề xuất khóa học thường mua kèm** - Cross-selling
4. **Danh sách yêu thích** - Lưu khóa học để xem sau
5. **So sánh khóa học** - So sánh chi tiết nhiều khóa
6. **Flash Sale tự động** - Ẩn khi hết hạn

### IV. Giỏ Hàng & Thanh Toán

1. **Giỏ hàng thông minh:**
   - Chọn/xóa khóa học riêng lẻ
   - Tính giá tự động
   - Lưu trữ tạm thời

2. **Trang đặt hàng:**
   - Mã giảm giá (Coupon)
   - Tính toán phí, thuế tự động
   - Chọn phương thức thanh toán

3. **Trang thanh toán:**
   - Hỗ trợ đa cổng: MoMo, VNPay, ZaloPay
   - Xử lý thanh toán an toàn
   - Callback xác nhận

4. **Xác nhận đặt hàng thành công:**
   - Gửi email xác nhận tự động
   - Đính kèm thông tin khóa học
   - Link truy cập khóa học

5. **Quản lý hóa đơn:**
   - Xuất hóa đơn PDF
   - Lịch sử giao dịch

### V. Quản Lý Tài Khoản Cá Nhân

1. **Trang tài khoản cá nhân** - Quản lý thông tin basic
2. **Đổi mật khẩu** - Xác thực mật khẩu cũ
3. **Quản lý địa chỉ** - Lưu trữ nhiều địa chỉ
4. **Chương trình khách hàng thân thiết** - Tích điểm, mua lại
5. **Theo dõi đơn hàng** - Xem trạng thái thanh toán

### VI. Tính Năng Học Tập

1. **Giao diện học tập:**
   - Video player với tốc độ đã lưu
   - Ghi chú tự động
   - Theo dõi tiến độ
   - Bookmark bài học
   - Full-screen mode

2. **Bài tập & kiểm tra:**
   - Quiz trắc nghiệm
   - Bài tập tự luận
   - Tự động chấm điểm
   - Phản hồi chi tiết
   - Lịch sử làm bài

3. **Diễn đàn & tương tác:**
   - Thảo luận bài học
   - Chat với giảng viên
   - Hỏi đáp cộng đồng
   - Thích/like bình luận

4. **Chứng chỉ:**
   - Tải chứng chỉ PDF
   - Chia sẻ trên LinkedIn
   - Xác minh chứng chỉ

### VII. Blog & SEO

1. **Danh sách bài viết** - Blog SEO
2. **Chi tiết bài viết** - Nội dung chi tiết với hình ảnh
3. **Tối ưu SEO** - Sitemap, meta tags, OG tags

## Các Tính Năng Quản Trị (Admin Panel)

### I. Tổng Quan & Thống Kê

1. **Dashboard Analytics:**
   - Doanh thu theo ngày/tháng/năm
   - Số lượng học viên mới
   - Số khóa học phổ biến
   - Tỷ lệ hoàn thành khóa học
   - Biểu đồ chuyên sâu (chart.js, recharts)

### II. Quản Lý Nội Dung & Khóa Học

1. **Quản lý danh mục** - CRUD (Create, Read, Update, Delete)
2. **Quản lý khóa học:**
   - Duyệt/phê duyệt khóa học
   - Chỉnh sửa thông tin
   - Quản lý giảng viên
   - Xem thống kê enrollments

3. **Quản lý bài học:**
   - Upload video/file
   - Sắp xếp thứ tự
   - Đặt prerequisite

4. **Quản lý bài viết tin tức** - CRUD
5. **Quản lý phản hồi & bình luận** - Duyệt, ẩn, xóa
6. **Import/Export** - Khóa học qua Excel/CSV

### III. Quản Lý Đơn Hàng & Học Viên

1. **Quản lý enrollments:**
   - Xem danh sách học viên
   - Theo dõi tiến độ học
   - Xuất chứng chỉ thủ công

2. **Quản lý giao dịch:**
   - Xem lịch sử thanh toán
   - Hoàn tiền
   - Xuất báo cáo doanh thu

3. **Quản lý tài khoản người dùng:**
   - Khóa/mở tài khoản
   - Xóa người dùng
   - Xem hoạt động

### IV. Tài Khoản & Phân Quyền

1. **Quản lý quản trị viên** - CRUD admin accounts
2. **Hệ thống phân quyền động:**
   - Admin (Quản lý toàn hệ thống)
   - Instructor (Tạo & quản lý khóa học)
   - Moderator (Duyệt nội dung)
   - Support (Hỗ trợ khách hàng)
   - Student (Học viên bình thường)

3. **Ghi log hoạt động** - Audit trail (ai, làm gì, lúc nào)

### V. Cấu Hình Hệ Thống & Giao Diện

1. **Cấu hình chung:**
   - Logo, tên hệ thống
   - Thông tin footer, liên hệ
   - Email cài đặt

2. **Chỉnh sửa giao diện kéo thả:**
   - Sắp xếp modules
   - Thay đổi bố cục
   - Preview real-time

3. **Quản lý khối giao diện:**
   - Chỉnh sửa banner
   - Cập nhật nội dung từng khối
   - Thêm/xóa modules

4. **Quản lý cache** - Clear cache khi cập nhật

### VI. Mã Giảm Giá & Thanh Toán

1. **Quản lý mã giảm giá:**
   - Tạo promotion code
   - Đặt điều kiện (min price, max usage)
   - Theo dõi sử dụng

2. **Quản lý cổng thanh toán:**
   - Cấu hình MoMo
   - Cấu hình VNPay
   - Cấu hình ZaloPay
   - Test mode / Live mode

### VII. SEO & Tối Ưu Hiệu Suất

1. **SEO nâng cao:**
   - Meta tags cho từng khóa học
   - OG tags cho social sharing
   - Structured data (schema.org)

2. **Cấu hình SEO tự động:**
   - Sitemap.xml
   - Robots.txt
   - Breadcrumbs

3. **Kiểm tra SEO** - Integration với SEO tools

## Kiến Trúc Cơ Sở Dữ Liệu

### Chiến Lược Dual ORM

- **OrmLite**: Tất cả dữ liệu ứng dụng (nhanh hơn, đơn giản hơn)
- **Entity Framework Core**: Chỉ ASP.NET Core Identity tables (Users, Roles, Claims)

Cả hai dùng cùng SQLite database (development) hoặc SQL Server (production).

### Các Bảng Chính

**Users & Auth:**
- ApplicationUser (Identity)
- UserRole
- UserClaim

**Khóa Học:**
- Course
- CourseCategory
- Lesson
- LessonResource
- Quiz
- QuizQuestion
- Quiz Answer

**Enrollment & Progress:**
- Enrollment
- EnrollmentProgress
- CourseCompletion
- Certificate

**Thanh Toán:**
- Payment
- PaymentTransaction
- Coupon
- CouponUsage

**Bài Tập & Kiểm Tra:**
- Assignment
- AssignmentSubmission
- QuizAttempt
- QuizAnswer

**Nội Dung & Quản Trị:**
- BlogPost
- BlogComment
- Review
- SystemConfiguration

## Luồng Xác Thực

1. ASP.NET Core Identity xử lý đăng ký/đăng nhập via Razor Pages tại `/Identity/*`
2. ServiceStack AuthFeature tích hợp với Identity via `IdentityAuth.For<ApplicationUser>()` trong [Configure.Auth.cs](MyProject/Configure.Auth.cs)
3. Custom claims thêm vào qua `AdditionalUserClaimsPrincipalFactory` và `CustomUserSession`
4. ServiceStack services sử dụng `[ValidateIsAuthenticated]` và `[ValidateHasRole]` cho authorization

## API Client Pattern

### Frontend Usage

```typescript
import { client } from '@/lib/gateway'
import { QueryCourses, CreateEnrollment } from '@/lib/dtos'

// Lấy danh sách khóa học
const response = await client.api(new QueryCourses({ 
  categoryId: 1, 
  minPrice: 0, 
  maxPrice: 1000 
}))

// Đăng ký khóa học
const enrollResponse = await client.api(new CreateEnrollment({ 
  courseId: 1 
}))
```

### Sử Dụng trong React Component

```typescript
import { useClient } from '@servicestack/react'
import { ApiResult } from '@servicestack/client'

export default function CourseCard({ courseId }: { courseId: number }) {
  const client = useClient()
  const [api, setApi] = useState<ApiResult<EnrollmentResponse>>(new ApiResult())
  
  const handleEnroll = async () => {
    setApi(new ApiResult())
    setApi(await client.api(new CreateEnrollment({ courseId })))
  }

  return (
    <div>
      {api.error && <div className="text-red-500">{api.error.message}</div>}
      {api.succeeded && <div className="text-green-500">Đăng ký thành công!</div>}
      <button onClick={handleEnroll} disabled={api.isLoading}>
        Đăng Ký Khóa Học
      </button>
    </div>
  )
}
```

### Auto Form Components

```jsx
import { AutoForm, AutoCreateForm, AutoEditForm } from '@servicestack/react'

// Generic form cho bất kỳ Request DTO nào
function CourseSearchForm() {
  return <AutoForm type="QueryCourses" panelClass="max-w-4xl" />
}

// Create course form cho admin/instructor
function CreateCourseForm() {
  return <AutoCreateForm type="CreateCourse" formStyle="card" />
}

// Edit course form
function EditCourseForm({ courseId }: { courseId: number }) {
  return (
    <AutoEditForm
      type="UpdateCourse"
      deleteType="DeleteCourse"
      heading="Chỉnh sửa khóa học"
      formStyle="card"
    />
  )
}
```

## Routing

- `/` → Trang chủ
- `/courses` → Danh sách khóa học
- `/courses/:id` → Chi tiết khóa học
- `/learn/:enrollmentId` → Giao diện học tập
- `/student/dashboard` → Bảng điều khiển học viên
- `/instructor/dashboard` → Bảng điều khiển giảng viên
- `/instructor/courses` → Quản lý khóa học
- `/admin/*` → Admin panel
- `/api/*` → ServiceStack APIs
- `/Identity/*` → ASP.NET Core Identity pages
- `/ui/*` → ServiceStack API Explorer
- `/admin-ui/*` → ServiceStack Admin UI (yêu cầu Admin role)
- `/types/typescript` → TypeScript DTOs (cho dtos.ts)

## Luồng Phát Triển

1. **Khởi động:** `dotnet watch` (khởi động .NET và Vite)
2. **Thay đổi backend:** Chỉnh sửa C# trong `MyProject.ServiceModel` hoặc `MyProject.ServiceInterface`
3. **Restart .NET Server**
4. **Sinh DTOs:** `cd MyProject.Client && npm run dtos`
5. **Thay đổi frontend:** Chỉnh sửa React files trong `MyProject.Client`
6. **Thêm CRUD feature:**
   - `npx okai init Course`
   - Chỉnh sửa `MyProject.ServiceModel/Course.d.ts`
   - `npx okai Course.d.ts`
   - `npm run migrate`

## Variables Môi Trường

- `KAMAL_DEPLOY_HOST` - Production hostname
- `PAYMENT_MOMO_PARTNER_CODE` - MoMo integration
- `PAYMENT_VNPAY_MERCHANT_ID` - VNPay integration
- `AI_API_KEY` - OpenAI/Gemini API key
- `SMTP_SERVER` - Email server
- `JWT_SECRET` - JWT token secret

## Deployment

GitHub Actions workflows trong `.github/workflows/` sử dụng [Kamal for Deployments](https://react-templates.net/docs/deployments):
- `build.yml` - CI build and test
- `build-container.yml` - Docker image build
- `release.yml` - Production deployment với Kamal

Cấu hình `KAMAL_DEPLOY_HOST` trong GitHub secrets. Kamal config trong `config/deploy.yml` dùng tên repository làm service names.

## Quy Tắc Phát Triển ServiceStack APIs

### DTOs-first Approach

Tất cả ServiceStack APIs sử dụng DTOs-first pattern. Tạo Request/Response DTOs trong `MyProject.ServiceModel/`:

```csharp
// MyProject.ServiceModel/Courses.cs

public class QueryCourses : QueryDb<Course>
{
    public int? CategoryId { get; set; }
    public decimal? MinPrice { get; set; }
    public decimal? MaxPrice { get; set; }
    public string? SearchTerm { get; set; }
}

public class CreateCourse : ICreateDb<Course>, IReturn<IdResponse>
{
    [ValidateNotEmpty]
    public string Title { get; set; }
    
    [ValidateNotEmpty]
    public string Description { get; set; }
    
    [ValidateGreaterThan(0)]
    public decimal Price { get; set; }
    
    [ValidateHasRole("Instructor")]
    public int InstructorId { get; set; }
}

public class UpdateCourse : IPatchDb<Course>, IReturn<IdResponse>
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public decimal Price { get; set; }
}

public class DeleteCourse : IDeleteDb<Course>, IReturn<IdResponse>
{
    public int Id { get; set; }
}
```

### Service Implementation

Implement services trong `MyProject.ServiceInterface/`:

```csharp
// MyProject.ServiceInterface/CourseServices.cs

public class CourseServices(IAutoQueryDb autoquery) : Service
{
    public async Task<object> Any(QueryCourses request)
    {
        using var db = autoquery.GetDb(request, base.Request);
        var q = autoquery.CreateQuery(request, base.Request, db);
        return await autoquery.ExecuteAsync(request, q, base.Request, db);
    }

    public object Any(CreateCourse request)
    {
        var course = request.ConvertTo<Course>();
        course.CreatedBy = base.Request.GetClaimsPrincipal()?.FindFirst("sub")?.Value;
        return new IdResponse { Id = (int)base.Db.Insert(course) };
    }
}
```

### API Validation

Sử dụng Declarative Validation Attributes:
- `[ValidateNotEmpty]` - Bắt buộc
- `[ValidateGreaterThan(0)]` - Giá trị phải lớn hơn 0
- `[ValidateEmail]` - Email hợp lệ
- `[ValidateHasRole("Role")]` - Chỉ users với role

### API Protection

- `[ValidateIsAuthenticated]` - Chỉ authenticated users
- `[ValidateHasRole("Role")]` - Chỉ users với role
- `[ValidateIsAdmin]` - Chỉ admin users

## Best Practices

### File Organization

1. **DTO Files:** Một file cho mỗi entity (Course.cs, Enrollment.cs, etc.)
2. **Service Files:** Một file cho mỗi entity (CourseServices.cs, EnrollmentServices.cs)
3. **Component Organization:** `MyProject.Client/components/` chia theo module
4. **Page Routing:** Sử dụng Next.js App Router với group folders: `(public)`, `(auth)`, `(student)`, `(instructor)`, `(admin)`

### Naming Conventions

- **DTOs:** `QueryCourses`, `CreateCourse`, `UpdateCourse`, `DeleteCourse`
- **Models:** `Course`, `Enrollment`, `Payment` (singular)
- **Components:** `CourseCard`, `EnrollmentForm`, `AdminDashboard` (PascalCase)
- **Files:** `course-card.tsx`, `enrollment-form.tsx` (kebab-case)
- **Database:** `Courses`, `Enrollments`, `Payments` (plural)

### Performance Tips

1. **Query Optimization:** Sử dụng AutoQuery filtering instead of loading all data
2. **Lazy Loading:** Load videos chỉ khi needed
3. **Caching:** Cache course data, user profiles
4. **Database Indexing:** Index frequently searched columns (courseId, userId, createdDate)
5. **CDN:** Serve videos từ CDN (AWS S3, Azure Blob Storage)

### Security

1. **JWT Tokens:** Secure token storage, HTTP-only cookies
2. **HTTPS:** All API calls must be HTTPS
3. **Rate Limiting:** Implement rate limiting trên authentication endpoints
4. **Input Validation:** Always validate server-side
5. **SQL Injection Prevention:** OrmLite/EF Core parameterized queries

## Testing Strategy

### Unit Tests

```csharp
[TestFixture]
public class CourseServiceTests
{
    [Test]
    public async Task CreateCourse_WithValidData_ReturnsIdResponse()
    {
        // Arrange
        var service = new CourseServices();
        var request = new CreateCourse { Title = "Test" };

        // Act
        var response = service.Any(request);

        // Assert
        Assert.That(response.Id, Is.GreaterThan(0));
    }
}
```

### Integration Tests

```typescript
// MyProject.Client/__tests__/courses.test.ts
import { client } from '@/lib/gateway'
import { QueryCourses } from '@/lib/dtos'

describe('Course APIs', () => {
  it('should fetch courses', async () => {
    const api = await client.api(new QueryCourses())
    expect(api.succeeded).toBe(true)
  })
})
```

## Support & Resources

- **ServiceStack Docs:** https://docs.servicestack.net
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com
- **React Best Practices:** https://react.dev

## Trạng Thái Dự Án

- [x] Scaffold project với .NET 10 + React 19 + Next.js
- [ ] Implement tất cả DTOs cho Courses, Enrollments, Payments, Users
- [ ] Build student dashboard và learning interface
- [ ] Build instructor dashboard và course builder
- [ ] Build admin panel với analytics
- [ ] Integrate payment gateways (MoMo, VNPay)
- [ ] Implement AI-powered features
- [ ] Write comprehensive tests
- [ ] Deploy to production