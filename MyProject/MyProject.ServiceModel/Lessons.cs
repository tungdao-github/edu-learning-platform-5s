using ServiceStack;
using ServiceStack.DataAnnotations;

namespace MyProject.ServiceModel;

public class GetLesson : IGet, IReturn<GetLessonResponse>
{
    public int Id { get; set; }
}

public class GetLessonResponse
{
    public Lesson Result { get; set; }
    public List<LessonResource> Resources { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}

// Lesson Resources (downloadables, attachments)
[Alias("LessonResources")]
public class LessonResource
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int LessonId { get; set; }
    
    [Required]
    public string Name { get; set; }
    
    public string Url { get; set; }
    
    public string ResourceType { get; set; } // PDF, Document, Code, etc.
    
    [Default(0)]
    public long FileSizeBytes { get; set; }
    
    [Default(0)]
    public int DisplayOrder { get; set; }
    
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
}

public class CreateLessonResource : ICreateDb<LessonResource>, IReturn<IdResponse>
{
    public int LessonId { get; set; }
    
    [ValidateNotEmpty]
    public string Name { get; set; }
    
    public string Url { get; set; }
    
    public string ResourceType { get; set; }
    
    public int DisplayOrder { get; set; }
}

public class DeleteLessonResource : IDeleteDb<LessonResource>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int Id { get; set; }
}
