using ServiceStack;
using ServiceStack.Data;
using MyProject.ServiceModel;
using ServiceStack.OrmLite;

namespace MyProject.ServiceInterface;

public class ReviewServices : Service
{
    public IAutoQueryDb AutoQuery { get; set; }
    public IDbConnectionFactory DbFactory { get; set; }

    public object Any(QueryReviews request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(GetReview request)
    {
        using var db = DbFactory.Open();
        var r = db.SingleById<Review>(request.Id);
        return new GetReviewResponse { Result = r };
    }

    public object Any(CreateReview request)
    {
        using var db = DbFactory.Open();
        var r = request.ConvertTo<Review>();
        var id = db.Insert(r, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(UpdateReview request)
    {
        using var db = DbFactory.Open();
        var r = request.ConvertTo<Review>();
        db.Update(r);
        return new IdResponse { Id = r.Id.ToString() };
    }

    public object Any(DeleteReview request)
    {
        using var db = DbFactory.Open();
        db.DeleteById<Review>(request.Id);
        return new IdResponse { Id = request.Id.ToString() };
    }

    public object Any(QueryLessonQuestions request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(CreateLessonQuestion request)
    {
        using var db = DbFactory.Open();
        var q = request.ConvertTo<LessonQuestion>();
        var id = db.Insert(q, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(AnswerLessonQuestion request)
    {
        using var db = DbFactory.Open();
        var a = request.ConvertTo<LessonAnswer>();
        var id = db.Insert(a, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(MarkAnswerAsCorrect request)
    {
        using var db = DbFactory.Open();
        var answer = db.SingleById<LessonAnswer>(request.AnswerId);
        if (answer == null) return new IdResponse { Id = "0" };
        answer.IsCorrectAnswer = true;
        db.Update(answer);
        return new IdResponse { Id = answer.Id.ToString() };
    }
}
