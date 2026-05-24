# Quick Start - Bắt Đầu Phát Triển LMS

## 📋 Chuẩn Bị Ban Đầu

### Kiểm tra môi trường
```bash
# Terminal 1: Verify .NET version
dotnet --version  # Should be 10.0+

# Terminal 2: Verify Node version
node --version    # Should be 18+
npm --version     # Should be 9+
```

### Khởi động Development Servers
```bash
# Terminal 1: From MyProject folder (chạy .NET + Next.js)
cd c:\Users\TUNG\edu-learning-platform-5s\MyProject
dotnet watch

# Terminal 2: Separate terminal for npm commands (nếu cần)
cd c:\Users\TUNG\edu-learning-platform-5s\MyProject\MyProject.Client
# Chỉ chạy nếu cần rebuild DTOs hoặc npm packages
npm run dtos
```

---

## 🚀 PHASE 1: Database & DTOs (First Task)

### Step 1.1: Create Course Model & Migration
**File:** `MyProject.ServiceModel/Courses.cs`

```csharp
// Request DTOs
public class QueryCourses : QueryDb<Course>
{
    public int? CategoryId { get; set; }
    public string? SearchTerm { get; set; }
    public decimal? MinPrice { get; set; }
    public decimal? MaxPrice { get; set; }
}

public class CreateCourse : ICreateDb<Course>, IReturn<IdResponse>
{
    [ValidateNotEmpty]
    public string Title { get; set; }
    
    [ValidateNotEmpty]
    public string Description { get; set; }
    
    [ValidateGreaterThan(0)]
    public decimal Price { get; set; }
    
    public int CategoryId { get; set; }
    public string Level { get; set; } // Beginner, Intermediate, Advanced
    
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

public class GetCourse : IGet, IReturn<GetCourseResponse>
{
    public int Id { get; set; }
}

public class GetCourseResponse
{
    public Course Result { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}
```

**File:** `MyProject/Migrations/Migration1001_CreateCourses.cs`

```csharp
using ServiceStack.OrmLite;

[assembly: HostingStartup(typeof(MyProject.CreateCoursesMigration))]

namespace MyProject;

public class CreateCoursesMigration : IHostingStartup
{
    public void Configure(IWebHostBuilder builder)
    {
        builder.ConfigureServices((context, services) =>
        {
            var migration = new Migration();
            migration.Up();
        });
    }

    public class Migration : MigrationBase
    {
        public override void Up()
        {
            if (!Db.TableExists<Course>())
            {
                Db.CreateTable<Course>();
            }
        }
    }
}
```

### Step 1.2: Create Course Model
**File:** `MyProject.ServiceInterface/Data/Course.cs`

```csharp
public class Course
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public string Title { get; set; }
    public string Description { get; set; }
    public decimal Price { get; set; }
    public int CategoryId { get; set; }
    public string Level { get; set; }
    public int InstructorId { get; set; }
    
    // Metadata
    public string ThumbnailUrl { get; set; }
    public decimal AverageRating { get; set; }
    public int ReviewCount { get; set; }
    public int EnrollmentCount { get; set; }
    
    // Timestamps
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedDate { get; set; } = DateTime.UtcNow;
    public string CreatedBy { get; set; }
    
    // Status
    [Default(1)]
    public bool IsPublished { get; set; } = true;
    
    [Default(1)]
    public bool IsActive { get; set; } = true;
}
```

### Step 1.3: Create Service Implementation
**File:** `MyProject.ServiceInterface/CourseServices.cs`

```csharp
[Authenticate]
public class CourseServices(IAutoQueryDb autoquery) : Service
{
    // Query courses (public)
    public async Task<object> Any(QueryCourses request)
    {
        using var db = autoquery.GetDb(request, Request);
        var q = autoquery.CreateQuery(request, Request, db);
        return await autoquery.ExecuteAsync(request, q, Request, db);
    }

    // Get course details (public)
    public object Any(GetCourse request)
    {
        var course = Db.SingleById<Course>(request.Id);
        if (course == null)
            throw HttpError.NotFound("Course not found");
        
        return new GetCourseResponse { Result = course };
    }

    // Create course (instructor only)
    [ValidateHasRole("Instructor")]
    public object Any(CreateCourse request)
    {
        var course = request.ConvertTo<Course>();
        course.CreatedBy = Request.GetClaimsPrincipal()?.FindFirst("sub")?.Value ?? "unknown";
        
        var id = Db.Insert(course);
        return new IdResponse { Id = (int)id };
    }

    // Update course (instructor only)
    [ValidateHasRole("Instructor")]
    public object Any(UpdateCourse request)
    {
        var course = Db.SingleById<Course>(request.Id);
        if (course == null)
            throw HttpError.NotFound("Course not found");
        
        // Verify ownership
        if (course.CreatedBy != Request.GetClaimsPrincipal()?.FindFirst("sub")?.Value)
            throw HttpError.Forbidden("You don't have permission to edit this course");
        
        request.PopulateWith(course);
        course.UpdatedDate = DateTime.UtcNow;
        
        Db.Update(course);
        return new IdResponse { Id = course.Id };
    }

    // Delete course (instructor only)
    [ValidateHasRole("Instructor")]
    public object Any(DeleteCourse request)
    {
        var course = Db.SingleById<Course>(request.Id);
        if (course == null)
            throw HttpError.NotFound("Course not found");
        
        Db.DeleteById<Course>(request.Id);
        return new IdResponse { Id = request.Id };
    }
}
```

### Step 1.4: Run Migration
```bash
cd MyProject
npm run migrate
```

### Step 1.5: Generate TypeScript DTOs
```bash
# Terminal: After .NET restart
cd MyProject.Client
npm run dtos
```

### Step 1.6: Verify in Browser
1. Open https://localhost:5001
2. Navigate to https://localhost:5001/ui/QueryCourses
3. Click "Try It Out"
4. Should return empty results (no courses yet)

---

## 📝 Next Tasks (Immediate Actions)

### TODO List for Next Session
- [ ] **Repeat Step 1** for other core models:
  - [ ] Enrollment model
  - [ ] Lesson model
  - [ ] Category model
  - [ ] User Profile extensions
  
- [ ] **Create basic components**
  - [ ] CourseCard component
  - [ ] CourseGrid component
  - [ ] SearchBar component

- [ ] **Build first page**
  - [ ] Homepage with course catalog
  - [ ] Course catalog page
  
- [ ] **Test API calls from frontend**

---

## 🔧 Debugging Tips

### If migration fails:
```bash
# Check database
sqlite3 MyProject/App_Data/app.db ".tables"

# Manually drop table if needed
sqlite3 MyProject/App_Data/app.db "DROP TABLE Course;"

# Run migrations again
npm run migrate
```

### If DTOs not generating:
```bash
# Restart .NET
# In .NET watch terminal, press Ctrl+C, then restart:
dotnet watch

# Then regenerate:
cd MyProject.Client && npm run dtos
```

### If API not working:
```bash
# Check ServiceStack logs in browser console (F12)
# Check .NET terminal for stack trace
# Verify role permissions are correct
```

---

## 📚 Reference Files

**Check these files for templates:**
- `AGENTS.md` - Development guidelines
- `DEVELOPMENT_PLAN.md` - Full plan
- `UI_DESIGN_REFERENCE.md` - Design patterns from sample
- `duongdi.md` - Original requirements

---

## ✅ Success Criteria (Phase 1)

After completing Phase 1:
- ✅ Courses table exists in database
- ✅ QueryCourses API returns empty list
- ✅ CreateCourse API works
- ✅ Course DTOs generated in TypeScript
- ✅ Can call API from TypeScript (no errors)

---

## 🎯 Quick Command Reference

```bash
# Start dev servers
cd MyProject && dotnet watch

# Regenerate DTOs after backend changes
cd MyProject.Client && npm run dtos

# Run migrations
cd MyProject && npm run migrate

# Revert last migration
cd MyProject && npm run revert:last

# Build frontend
cd MyProject.Client && npm run build

# Run frontend tests
cd MyProject.Client && npm run test

# Access ServiceStack UI
https://localhost:5001/ui
```

---

## 📞 When Stuck

1. **API Error?** → Check `/ui` endpoint, look at "Response"
2. **DTO not generated?** → Did you restart .NET? Run `npm run dtos` again
3. **Role authorization fails?** → Verify user has role assigned in database
4. **Database locked?** → Close other processes, restart .NET
5. **Console errors?** → Check browser F12 → Console tab

---

**Ready to start? Begin with Step 1.1 above! 🚀**
