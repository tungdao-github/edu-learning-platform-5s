using ServiceStack;
using ServiceStack.DataAnnotations;

namespace MyProject.ServiceModel;

[Alias("WishlistItems")]
public class WishlistItem
{
    [AutoIncrement]
    public int Id { get; set; }
    public int CourseId { get; set; }
    public string UserId { get; set; }
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
}

public class QueryWishlistItems : QueryDb<WishlistItem>
{
    public string? UserId { get; set; }
    public int? CourseId { get; set; }
}

[ValidateIsAuthenticated]
public class AddWishlistItem : ICreateDb<WishlistItem>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int CourseId { get; set; }
    [ValidateNotEmpty]
    public string UserId { get; set; }
}

[ValidateIsAuthenticated]
public class RemoveWishlistItem : IDeleteDb<WishlistItem>, IReturnVoid
{
    public int? Id { get; set; }
    public int? CourseId { get; set; }
    [ValidateNotEmpty]
    public string UserId { get; set; }
}
