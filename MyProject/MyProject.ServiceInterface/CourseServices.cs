using ServiceStack;
using ServiceStack.Data;
using MyProject.ServiceModel;
using ServiceStack.OrmLite;

namespace MyProject.ServiceInterface;

public class CourseServices : Service
{
    public IAutoQueryDb AutoQuery { get; set; }
    public IDbConnectionFactory DbFactory { get; set; }

    public object Any(QueryCourses request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(CreateCourse request)
    {
        using var db = DbFactory.Open();
        var course = request.ConvertTo<Course>();
        course.CreatedBy = base.Request.GetSession()?.UserAuthId ?? "system";
        course.CreatedDate = DateTime.UtcNow;
        var id = db.Insert(course, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(UpdateCourse request)
    {
        using var db = DbFactory.Open();
        var course = request.ConvertTo<Course>();
        db.Update(course);
        return new IdResponse { Id = course.Id.ToString() };
    }

    public void Any(DeleteCourse request)
    {
        using var db = DbFactory.Open();
        if (request.Ids != null && request.Ids.Count > 0)
            db.DeleteByIds<Course>(request.Ids);
        else if (request.Id.HasValue)
            db.DeleteById<Course>(request.Id.Value);
    }
}
