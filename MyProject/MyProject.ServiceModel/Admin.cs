using ServiceStack;
using ServiceStack.DataAnnotations;

namespace MyProject.ServiceModel;

[ValidateHasRole("Admin")]
public class GetAdminDashboard : IReturn<AdminDashboardResponse>
{
    public DateTime? FromDate { get; set; }
    public DateTime? ToDate { get; set; }
}

public class AdminDashboardResponse
{
    public int TotalStudents { get; set; }
    public int TotalInstructors { get; set; }
    public int TotalCourses { get; set; }
    public int ActiveCourses { get; set; }
    public int PendingCourses { get; set; }
    public int TotalEnrollments { get; set; }
    public int CompletedEnrollments { get; set; }
    public decimal RevenueThisMonth { get; set; }
    public decimal RevenueLastMonth { get; set; }
    public decimal LifetimeRevenue { get; set; }
    public int PendingReviews { get; set; }
    public int ActiveUsers { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}

[ValidateHasRole("Admin")]
public class QueryCourseStatistics : IReturn<QueryCourseStatisticsResponse>
{
    public int? CourseId { get; set; }
    public DateTime? FromDate { get; set; }
    public DateTime? ToDate { get; set; }
}

public class QueryCourseStatisticsResponse
{
    public int CourseId { get; set; }
    public string CourseTitle { get; set; }
    public int Enrollments { get; set; }
    public decimal Revenue { get; set; }
    public decimal AverageRating { get; set; }
    public int CompletionRate { get; set; }
    public int NewStudents { get; set; }
    public int ReturningStudents { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}

[ValidateHasRole("Admin")]
public class QueryEnrollmentActivity : IReturn<QueryEnrollmentActivityResponse>
{
    public DateTime? FromDate { get; set; }
    public DateTime? ToDate { get; set; }
}

public class QueryEnrollmentActivityResponse
{
    public int TotalEnrollments { get; set; }
    public int NewEnrollments { get; set; }
    public int CompletedEnrollments { get; set; }
    public int CancelledEnrollments { get; set; }
    public decimal TotalRevenue { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}

[ValidateHasRole("Admin")]
public class QueryUserActivity : IReturn<QueryUserActivityResponse>
{
    public DateTime? FromDate { get; set; }
    public DateTime? ToDate { get; set; }
}

public class QueryUserActivityResponse
{
    public int ActiveStudents { get; set; }
    public int ActiveInstructors { get; set; }
    public int NewRegistrations { get; set; }
    public int ReturningUsers { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}
