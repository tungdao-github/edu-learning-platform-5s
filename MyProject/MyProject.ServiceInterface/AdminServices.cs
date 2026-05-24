using ServiceStack;
using ServiceStack.Data;
using MyProject.Data;
using MyProject.ServiceModel;
using ServiceStack.OrmLite;

namespace MyProject.ServiceInterface;

public class AdminServices : Service
{
    public IDbConnectionFactory DbFactory { get; set; }

    public object Any(GetAdminDashboard request)
    {
        using var db = DbFactory.Open();
        var resp = new AdminDashboardResponse();
        resp.TotalCourses = (int)db.Count<Course>();
        resp.ActiveCourses = (int)db.Count<Course>(c => c.Status == CourseStatus.Published);
        resp.PendingCourses = (int)db.Count<Course>(c => c.Status == CourseStatus.PendingReview);
        resp.TotalEnrollments = (int)db.Count<Enrollment>();
        resp.CompletedEnrollments = (int)db.Count<Enrollment>(e => e.CompletedDate != null);
        resp.LifetimeRevenue = db.Scalar<decimal?>("SELECT SUM(FinalAmount) FROM Payments") ?? 0m;
        return resp;
    }

    public object Any(QueryCourseStatistics request)
    {
        using var db = DbFactory.Open();
        var stats = new QueryCourseStatisticsResponse();
        if (request.CourseId.HasValue)
        {
            var c = db.SingleById<Course>(request.CourseId.Value);
            stats.CourseId = c.Id;
            stats.CourseTitle = c.Title;
            stats.Enrollments = (int)db.Count<Enrollment>(e => e.CourseId == c.Id);
            stats.Revenue = db.Scalar<decimal?>("SELECT SUM(FinalAmount) FROM Payments WHERE CourseId = @id", new { id = c.Id }) ?? 0m;
            stats.AverageRating = db.Scalar<decimal?>("SELECT AVG(Rating) FROM Reviews WHERE CourseId = @id", new { id = c.Id }) ?? 0m;
        }
        return stats;
    }

    public object Any(QueryEnrollmentActivity request)
    {
        using var db = DbFactory.Open();
        var resp = new QueryEnrollmentActivityResponse();
        resp.TotalEnrollments = (int)db.Count<Enrollment>();
        var fromDate = request.FromDate ?? DateTime.UtcNow.AddDays(-30);
        resp.NewEnrollments = (int)db.Count<Enrollment>(e => e.CreatedDate >= fromDate);
        resp.CompletedEnrollments = (int)db.Count<Enrollment>(e => e.CompletedDate != null && e.CompletedDate >= fromDate);
        resp.TotalRevenue = db.Scalar<decimal?>("SELECT SUM(FinalAmount) FROM Payments") ?? 0m;
        return resp;
    }

    public object Any(QueryUserActivity request)
    {
        using var db = DbFactory.Open();
        var resp = new QueryUserActivityResponse();
        resp.ActiveStudents = (int)db.Count<ApplicationUser>();
        resp.ActiveInstructors = (int)db.Count<ApplicationUser>();
        resp.NewRegistrations = 0;
        resp.ReturningUsers = 0;
        return resp;
    }
}
