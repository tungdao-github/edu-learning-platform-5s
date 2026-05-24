using ServiceStack;
using ServiceStack.Data;
using MyProject.ServiceModel;
using ServiceStack.OrmLite;

namespace MyProject.ServiceInterface;

public class LessonServices : Service
{
    public IAutoQueryDb AutoQuery { get; set; }
    public IDbConnectionFactory DbFactory { get; set; }

    public object Any(QueryLessons request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(GetLesson request)
    {
        using var db = DbFactory.Open();
        var lesson = db.SingleById<Lesson>(request.Id);
        var resources = db.Select<LessonResource>(r => r.LessonId == request.Id);
        return new GetLessonResponse { Result = lesson, Resources = resources };
    }

    public object Any(CreateLesson request)
    {
        using var db = DbFactory.Open();
        var l = request.ConvertTo<Lesson>();
        var id = db.Insert(l, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(UpdateLesson request)
    {
        using var db = DbFactory.Open();
        var l = request.ConvertTo<Lesson>();
        db.Update(l);
        return new IdResponse { Id = l.Id.ToString() };
    }

    public void Any(DeleteLesson request)
    {
        using var db = DbFactory.Open();
        if (request.Ids != null && request.Ids.Count > 0)
            db.DeleteByIds<Lesson>(request.Ids);
        else if (request.Id > 0)
            db.DeleteById<Lesson>(request.Id);
    }

    public object Any(CreateLessonResource request)
    {
        using var db = DbFactory.Open();
        var r = request.ConvertTo<LessonResource>();
        var id = db.Insert(r, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public void Any(DeleteLessonResource request)
    {
        using var db = DbFactory.Open();
        db.DeleteById<LessonResource>(request.Id);
    }
}
