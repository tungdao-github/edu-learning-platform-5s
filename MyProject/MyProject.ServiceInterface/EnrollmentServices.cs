using ServiceStack;
using ServiceStack.Data;
using MyProject.ServiceModel;
using ServiceStack.OrmLite;

namespace MyProject.ServiceInterface;

public class EnrollmentServices : Service
{
    public IAutoQueryDb AutoQuery { get; set; }
    public IDbConnectionFactory DbFactory { get; set; }

    public object Any(QueryEnrollments request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(CreateEnrollment request)
    {
        using var db = DbFactory.Open();
        var e = request.ConvertTo<Enrollment>();
        var id = db.Insert(e, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(UpdateEnrollment request)
    {
        using var db = DbFactory.Open();
        var e = request.ConvertTo<Enrollment>();
        db.Update(e);
        return new IdResponse { Id = e.Id.ToString() };
    }

    public void Any(DeleteEnrollment request)
    {
        using var db = DbFactory.Open();
        if (request.Ids != null && request.Ids.Count > 0)
            db.DeleteByIds<Enrollment>(request.Ids);
        else if (request.Id.HasValue)
            db.DeleteById<Enrollment>(request.Id.Value);
    }

    public object Any(QueryLessonProgresses request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(CreateLessonProgress request)
    {
        using var db = DbFactory.Open();
        var p = request.ConvertTo<LessonProgress>();
        var id = db.Insert(p, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(UpdateLessonProgress request)
    {
        using var db = DbFactory.Open();
        var p = request.ConvertTo<LessonProgress>();
        db.Update(p);
        return new IdResponse { Id = p.Id.ToString() };
    }

    public void Any(DeleteLessonProgress request)
    {
        using var db = DbFactory.Open();
        if (request.Ids != null && request.Ids.Count > 0)
            db.DeleteByIds<LessonProgress>(request.Ids);
        else if (request.Id.HasValue)
            db.DeleteById<LessonProgress>(request.Id.Value);
    }
}
