using ServiceStack;
using ServiceStack.DataAnnotations;

namespace MyProject.ServiceModel;

public class QueryReviews : QueryDb<Review>
{
    public int? CourseId { get; set; }
    public int? StudentId { get; set; }
}

public class GetReview : IGet, IReturn<GetReviewResponse>
{
    [ValidateGreaterThan(0)]
    public int Id { get; set; }
}

public class GetReviewResponse
{
    public Review Result { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}

[ValidateIsAuthenticated]
public class CreateReview : ICreateDb<Review>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int CourseId { get; set; }
    
    public int Rating { get; set; }
    
    [ValidateNotEmpty]
    public string ReviewText { get; set; }
}

[ValidateIsAuthenticated]
public class UpdateReview : IPatchDb<Review>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int Id { get; set; }
    
    public int Rating { get; set; }
    
    public string ReviewText { get; set; }
}

[ValidateIsAuthenticated]
public class DeleteReview : IDeleteDb<Review>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int Id { get; set; }
}

[Alias("Reviews")]
public class Review
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int CourseId { get; set; }
    
    public int StudentId { get; set; }
    
    [Default(5)]
    public int Rating { get; set; }
    
    [Required]
    public string ReviewText { get; set; }
    
    [Default(0)]
    public int HelpfulCount { get; set; }
    
    [Default(0)]
    public int UnhelpfulCount { get; set; }
    
    [Default(0)]
    public bool IsVerifiedPurchase { get; set; }
    
    [Default(0)]
    public bool IsApproved { get; set; }
    
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
    
    public DateTime UpdatedDate { get; set; }
}

// Review helpful/unhelpful
[Alias("ReviewVotes")]
public class ReviewVote
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int ReviewId { get; set; }
    
    public int StudentId { get; set; }
    
    [Required]
    public string VoteType { get; set; } // Helpful, Unhelpful
    
    public DateTime VotedDate { get; set; } = DateTime.UtcNow;
}

public class VoteReview : IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int ReviewId { get; set; }
    
    [ValidateNotEmpty]
    public string VoteType { get; set; } // Helpful, Unhelpful
}

public class UnvoteReview : IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int ReviewId { get; set; }
    
    [ValidateNotEmpty]
    public string VoteType { get; set; }
}

// Questions/Q&A
[Alias("LessonQuestions")]
public class LessonQuestion
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int LessonId { get; set; }
    
    public int StudentId { get; set; }
    
    [Required]
    public string QuestionText { get; set; }
    
    [Default(0)]
    public int AnswerCount { get; set; }
    
    [Default(0)]
    public int ViewCount { get; set; }
    
    [Default(0)]
    public bool IsAnswered { get; set; }
    
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
}

[Alias("LessonAnswers")]
public class LessonAnswer
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int QuestionId { get; set; }
    
    public int StudentId { get; set; }
    
    [Required]
    public string AnswerText { get; set; }
    
    [Default(0)]
    public bool IsCorrectAnswer { get; set; }
    
    [Default(0)]
    public bool IsInstructorAnswer { get; set; }
    
    [Default(0)]
    public int HelpfulCount { get; set; }
    
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
}

public class QueryLessonQuestions : QueryDb<LessonQuestion>
{
    public int? LessonId { get; set; }
}

[ValidateIsAuthenticated]
public class CreateLessonQuestion : ICreateDb<LessonQuestion>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int LessonId { get; set; }
    
    [ValidateNotEmpty]
    public string QuestionText { get; set; }
}

[ValidateIsAuthenticated]
public class AnswerLessonQuestion : ICreateDb<LessonAnswer>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int QuestionId { get; set; }
    
    [ValidateNotEmpty]
    public string AnswerText { get; set; }
}

public class QueryLessonAnswers : QueryDb<LessonAnswer>
{
    public int? QuestionId { get; set; }
}

[ValidateHasRole("Instructor")]
public class MarkAnswerAsCorrect : IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int AnswerId { get; set; }
}
