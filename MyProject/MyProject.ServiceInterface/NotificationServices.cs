using ServiceStack;
using ServiceStack.Data;
using MyProject.ServiceModel;
using ServiceStack.OrmLite;

namespace MyProject.ServiceInterface;

public class NotificationServices : Service
{
    public IAutoQueryDb AutoQuery { get; set; }
    public IDbConnectionFactory DbFactory { get; set; }

    public object Any(QueryNotifications request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(CreateNotification request)
    {
        using var db = DbFactory.Open();
        var n = request.ConvertTo<Notification>();
        var id = db.Insert(n, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public object Any(UpdateNotification request)
    {
        using var db = DbFactory.Open();
        var n = request.ConvertTo<Notification>();
        db.Update(n);
        return new IdResponse { Id = n.Id.ToString() };
    }

    public void Any(DeleteNotification request)
    {
        using var db = DbFactory.Open();
        if (request.Ids != null && request.Ids.Count > 0)
            db.DeleteByIds<Notification>(request.Ids);
        else if (request.Id.HasValue)
            db.DeleteById<Notification>(request.Id.Value);
    }

    public object Any(MarkNotificationRead request)
    {
        using var db = DbFactory.Open();
        var n = db.SingleById<Notification>(request.Id);
        if (n == null) return new IdResponse { Id = "0" };
        n.IsRead = true; n.ReadDate = DateTime.UtcNow;
        db.Update(n);
        return new IdResponse { Id = n.Id.ToString() };
    }
}
