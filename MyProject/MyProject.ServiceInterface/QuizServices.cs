using ServiceStack;
using ServiceStack.Data;
using MyProject.ServiceModel;
using ServiceStack.OrmLite;

namespace MyProject.ServiceInterface;

public class QuizServices : Service
{
    public IAutoQueryDb AutoQuery { get; set; }
    public IDbConnectionFactory DbFactory { get; set; }

    public object Any(QueryQuizzes request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(GetQuiz request)
    {
        using var db = DbFactory.Open();
        var quiz = db.SingleById<Quiz>(request.Id);
        var questions = db.Select<QuizQuestion>(qq => qq.QuizId == request.Id);
        return new GetQuizResponse { Result = quiz, Questions = questions };
    }

    public object Any(CreateQuiz request)
    {
        using var db = DbFactory.Open();
        var q = request.ConvertTo<Quiz>();
        var id = db.Insert(q, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(UpdateQuiz request)
    {
        using var db = DbFactory.Open();
        var q = request.ConvertTo<Quiz>();
        db.Update(q);
        return new IdResponse { Id = q.Id.ToString() };
    }

    public void Any(DeleteQuiz request)
    {
        using var db = DbFactory.Open();
        db.DeleteById<Quiz>(request.Id);
    }

    public object Any(CreateQuizQuestion request)
    {
        using var db = DbFactory.Open();
        var q = request.ConvertTo<QuizQuestion>();
        var id = db.Insert(q, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(CreateAnswerOption request)
    {
        using var db = DbFactory.Open();
        var a = request.ConvertTo<QuizAnswerOption>();
        var id = db.Insert(a, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(SubmitQuizAttempt request)
    {
        using var db = DbFactory.Open();
        var attempt = request.ConvertTo<QuizAttempt>();
        attempt.AttemptedDate = DateTime.UtcNow;
        var id = db.Insert(attempt, selectIdentity: true);
        return new SubmitQuizAttemptResponse { AttemptId = (int)id, Score = attempt.Score, IsPassed = attempt.IsPassed };
    }

    public object Any(QueryQuizAttempts request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(GetQuizAttempt request)
    {
        using var db = DbFactory.Open();
        var attempt = db.SingleById<QuizAttempt>(request.Id);
        return new GetQuizAttemptResponse { Result = attempt };
    }
}
