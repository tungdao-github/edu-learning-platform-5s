using ServiceStack;
using ServiceStack.DataAnnotations;

namespace MyProject.ServiceModel;

[Alias("Notifications")]
public class Notification
{
    [AutoIncrement]
    public int Id { get; set; }
    public string UserId { get; set; }
    public string Title { get; set; }
    public string Message { get; set; }
    public string NotificationType { get; set; }
    public bool IsRead { get; set; }
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
    public DateTime? ReadDate { get; set; }
}

public class QueryNotifications : QueryDb<Notification>
{
    public string? UserId { get; set; }
    public bool? IsRead { get; set; }
}

public class CreateNotification : ICreateDb<Notification>, IReturn<IdResponse>
{
    [ValidateNotEmpty]
    public string UserId { get; set; }
    [ValidateNotEmpty]
    public string Title { get; set; }
    [ValidateNotEmpty]
    public string Message { get; set; }
    public string NotificationType { get; set; }
}

public class UpdateNotification : IPatchDb<Notification>, IReturn<IdResponse>
{
    public int Id { get; set; }
    public bool? IsRead { get; set; }
}

public class DeleteNotification : IDeleteDb<Notification>, IReturnVoid
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}

public class MarkNotificationRead : IReturn<IdResponse>
{
    public int Id { get; set; }
    public string UserId { get; set; }
}
