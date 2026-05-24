using ServiceStack;
using ServiceStack.Data;
using MyProject.ServiceModel;
using ServiceStack.OrmLite;

namespace MyProject.ServiceInterface;

public class WishlistServices : Service
{
    public IAutoQueryDb AutoQuery { get; set; }
    public IDbConnectionFactory DbFactory { get; set; }

    public object Any(QueryWishlistItems request)
    {
        using var db = AutoQuery.GetDb(request, base.Request);
        var q = AutoQuery.CreateQuery(request, base.Request, db);
        return AutoQuery.Execute(request, q, base.Request, db);
    }

    public object Any(AddWishlistItem request)
    {
        using var db = DbFactory.Open();
        var w = request.ConvertTo<WishlistItem>();
        var id = db.Insert(w, selectIdentity: true);
        return new IdResponse { Id = id.ToString() };
    }

    public void Any(RemoveWishlistItem request)
    {
        using var db = DbFactory.Open();
        if (request.Id.HasValue)
            db.DeleteById<WishlistItem>(request.Id.Value);
        else if (request.CourseId.HasValue)
            db.Delete<WishlistItem>(wi => wi.CourseId == request.CourseId && wi.UserId == request.UserId);
    }
}
