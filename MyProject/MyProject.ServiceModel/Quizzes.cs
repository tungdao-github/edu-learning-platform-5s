using ServiceStack;
using ServiceStack.DataAnnotations;

namespace MyProject.ServiceModel;

public class QueryQuizzes : QueryDb<Quiz>
{
    public int? CourseId { get; set; }
    public int? LessonId { get; set; }
}

public class GetQuiz : IGet, IReturn<GetQuizResponse>
{
    [ValidateGreaterThan(0)]
    public int Id { get; set; }
}

public class GetQuizResponse
{
    public Quiz Result { get; set; }
    public List<QuizQuestion> Questions { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}

[ValidateHasRole("Instructor")]
public class CreateQuiz : ICreateDb<Quiz>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int LessonId { get; set; }
    
    [ValidateNotEmpty]
    public string Title { get; set; }
    
    public string Description { get; set; }
    
    [Default(60)]
    public int TimeLimit { get; set; } // seconds
    
    [Default(0)]
    public int PassingPercentage { get; set; }
    
    [Default(1)]
    public bool AllowRetake { get; set; }
}

[ValidateHasRole("Instructor")]
public class UpdateQuiz : IPatchDb<Quiz>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int Id { get; set; }
    
    public string Title { get; set; }
    public string Description { get; set; }
    public int TimeLimit { get; set; }
    public int PassingPercentage { get; set; }
    public bool AllowRetake { get; set; }
}

[ValidateHasRole("Instructor")]
public class DeleteQuiz : IDeleteDb<Quiz>, IReturn<IdResponse>
{
    [ValidateGreaterThan(0)]
    public int Id { get; set; }
}

[Alias("Quizzes")]
public class Quiz
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int LessonId { get; set; }
    
    [Required]
    public string Title { get; set; }
    
    public string Description { get; set; }
    
    [Default(60)]
    public int TimeLimit { get; set; }
    
    [Default(0)]
    public int PassingPercentage { get; set; }
    
    [Default(1)]
    public bool AllowRetake { get; set; }
    
    [Default(0)]
    public decimal AverageScore { get; set; }
    
    [Default(0)]
    public int TotalAttempts { get; set; }
    
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
    
    public string CreatedBy { get; set; }
}

// Questions
[Alias("QuizQuestions")]
public class QuizQuestion
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int QuizId { get; set; }
    
    [Required]
    public string QuestionText { get; set; }
    
    [Required]
    public string QuestionType { get; set; } // MultipleChoice, MultipleSelect, ShortAnswer, TrueFalse
    
    [Default(1)]
    public int Points { get; set; }
    
    [Default(0)]
    public int DisplayOrder { get; set; }
    
    public string ExplanationText { get; set; }
}

[Alias("QuizAnswerOptions")]
public class QuizAnswerOption
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int QuestionId { get; set; }
    
    [Required]
    public string AnswerText { get; set; }
    
    [Default(0)]
    public bool IsCorrect { get; set; }
    
    [Default(0)]
    public int DisplayOrder { get; set; }
}

// Attempts
[Alias("QuizAttempts")]
public class QuizAttempt
{
    [AutoIncrement]
    public int Id { get; set; }
    
    public int QuizId { get; set; }
    
    public int StudentId { get; set; }
    
    [Default(0)]
    public decimal Score { get; set; }
    
    [Default(0)]
    public int SecondsTaken { get; set; }
    
    [Default(0)]
    public bool IsPassed { get; set; }
    
    public DateTime AttemptedDate { get; set; } = DateTime.UtcNow;
}

public class CreateQuizQuestion : ICreateDb<QuizQuestion>, IReturn<IdResponse>
{
    public int QuizId { get; set; }
    
    [ValidateNotEmpty]
    public string QuestionText { get; set; }
    
    public string QuestionType { get; set; }
    
    public int Points { get; set; }
    
    public int DisplayOrder { get; set; }
    
    public string ExplanationText { get; set; }
}

public class CreateAnswerOption : ICreateDb<QuizAnswerOption>, IReturn<IdResponse>
{
    public int QuestionId { get; set; }
    
    [ValidateNotEmpty]
    public string AnswerText { get; set; }
    
    public bool IsCorrect { get; set; }
    
    public int DisplayOrder { get; set; }
}

[ValidateIsAuthenticated]
public class SubmitQuizAttempt : IReturn<SubmitQuizAttemptResponse>
{
    [ValidateGreaterThan(0)]
    public int QuizId { get; set; }
    
    public Dictionary<int, string> Answers { get; set; } // QuestionId -> Answer
    
    public int SecondsTaken { get; set; }
}

public class SubmitQuizAttemptResponse
{
    public int AttemptId { get; set; }
    public decimal Score { get; set; }
    public bool IsPassed { get; set; }
    public Dictionary<int, bool> AnswerCorrectness { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}

public class QueryQuizAttempts : QueryDb<QuizAttempt>
{
    public int? QuizId { get; set; }
    public int? StudentId { get; set; }
}

public class GetQuizAttempt : IGet, IReturn<GetQuizAttemptResponse>
{
    [ValidateGreaterThan(0)]
    public int Id { get; set; }
}

public class GetQuizAttemptResponse
{
    public QuizAttempt Result { get; set; }
    public ResponseStatus ResponseStatus { get; set; }
}
