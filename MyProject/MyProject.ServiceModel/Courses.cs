using System;
using System.IO;
using System.Collections;
using System.Collections.Generic;
using System.Runtime.Serialization;
using ServiceStack;
using ServiceStack.DataAnnotations;
using MyProject;

namespace MyProject.ServiceModel;

[Tag("Learning")]
[AutoApply(Behavior.AuditQuery)]
[ValidateHasRole("Instructor")]
public class QueryCourses : QueryDb<Course>
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditCreate)]
[ValidateHasRole("Instructor")]
public class CreateCourse : ICreateDb<Course>, IReturn<IdResponse>
{
    [ValidateNotEmpty]
    public string Slug { get; set; }
    [ValidateNotEmpty]
    public string Title { get; set; }
    [ValidateNotEmpty]
    public string Tagline { get; set; }
    [Input(Type="textarea")]
    [ValidateNotEmpty]
    public string Description { get; set; }
    [ValidateNotEmpty]
    public string Category { get; set; }
    public CourseLevel Level { get; set; }
    [ValidateNotEmpty]
    public string Language { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public decimal Price { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public decimal? SalePrice { get; set; }
    public string? ThumbnailUrl { get; set; }
    public string? PreviewVideoUrl { get; set; }
    public CourseStatus Status { get; set; }
    public string? ReviewNote { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditModify)]
[ValidateHasRole("Instructor")]
public class UpdateCourse : IPatchDb<Course>, IReturn<IdResponse>
{
    public int Id { get; set; }
    public string? Slug { get; set; }
    public string? Title { get; set; }
    public string? Tagline { get; set; }
    [Input(Type="textarea")]
    public string? Description { get; set; }
    public string? Category { get; set; }
    public CourseLevel? Level { get; set; }
    public string? Language { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public decimal? Price { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public decimal? SalePrice { get; set; }
    public string? ThumbnailUrl { get; set; }
    public string? PreviewVideoUrl { get; set; }
    public CourseStatus? Status { get; set; }
    public string? ReviewNote { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditSoftDelete)]
[ValidateHasRole("Admin")]
[ValidateHasRole("Instructor")]
public class DeleteCourse : IDeleteDb<Course>, IReturnVoid
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditQuery)]
[ValidateHasRole("Instructor")]
public class QueryCourseSections : QueryDb<CourseSection>
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditCreate)]
[ValidateHasRole("Instructor")]
public class CreateCourseSection : ICreateDb<CourseSection>, IReturn<IdResponse>
{
    public int CourseId { get; set; }
    [ValidateNotEmpty]
    public string Title { get; set; }
    public string? Summary { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public int SortOrder { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditModify)]
[ValidateHasRole("Instructor")]
public class UpdateCourseSection : IPatchDb<CourseSection>, IReturn<IdResponse>
{
    public int Id { get; set; }
    public int? CourseId { get; set; }
    public string? Title { get; set; }
    public string? Summary { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public int? SortOrder { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditSoftDelete)]
[ValidateHasRole("Instructor")]
[ValidateHasRole("Instructor")]
public class DeleteCourseSection : IDeleteDb<CourseSection>, IReturnVoid
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditQuery)]
[ValidateHasRole("Instructor")]
public class QueryLessons : QueryDb<Lesson>
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditCreate)]
[ValidateHasRole("Instructor")]
public class CreateLesson : ICreateDb<Lesson>, IReturn<IdResponse>
{
    public int CourseId { get; set; }
    public int SectionId { get; set; }
    [ValidateNotEmpty]
    public string Title { get; set; }
    public LessonType Type { get; set; }
    public string? ContentUrl { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public int DurationSeconds { get; set; }
    public bool IsPreview { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public int SortOrder { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditModify)]
[ValidateHasRole("Instructor")]
public class UpdateLesson : IPatchDb<Lesson>, IReturn<IdResponse>
{
    public int Id { get; set; }
    public int? CourseId { get; set; }
    public int? SectionId { get; set; }
    public string? Title { get; set; }
    public LessonType? Type { get; set; }
    public string? ContentUrl { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public int? DurationSeconds { get; set; }
    public bool? IsPreview { get; set; }
    [ValidateGreaterThanOrEqual(0)]
    public int? SortOrder { get; set; }
}

[Tag("Learning")]
[AutoApply(Behavior.AuditSoftDelete)]
[ValidateHasRole("Instructor")]
[ValidateHasRole("Instructor")]
public class DeleteLesson : IDeleteDb<Lesson>, IReturnVoid
{
    public int? Id { get; set; }
    public List<int>? Ids { get; set; }
}


[Icon(Svg="<svg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 512 512'><path fill='currentColor' d='M464 48c-67.61.29-117.87 9.6-154.24 25.69c-27.14 12-37.76 21.08-37.76 51.84V448c41.57-37.5 78.46-48 224-48V48ZM48 48c67.61.29 117.87 9.6 154.24 25.69c27.14 12 37.76 21.08 37.76 51.84V448c-41.57-37.5-78.46-48-224-48V48Z'/></svg>")]
public class Course : AuditBase
{
    [AutoIncrement]
    public int Id { get; set; }
    [Index(Unique=true)]
    public string Slug { get; set; }
    public string Title { get; set; }
    public string Tagline { get; set; }
    public string Description { get; set; }
    public string Category { get; set; }
    public CourseLevel Level { get; set; }
    public string Language { get; set; }
    public decimal Price { get; set; }
    public decimal? SalePrice { get; set; }
    public string? ThumbnailUrl { get; set; }
    public string? PreviewVideoUrl { get; set; }
    public CourseStatus Status { get; set; }
    public string? ReviewNote { get; set; }
}

[Icon(Svg="<svg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'><path fill='currentColor' d='M2 2h20v20H2zm2 2v5.5h16V4zm16 7.5H4V20h16zM5.996 6H8v2h-.004v.004h-2zM10 6h8v2h-8z'/></svg>")]
public class CourseSection : AuditBase
{
    [AutoIncrement]
    public int Id { get; set; }
    [References(typeof(Course))]
    public int CourseId { get; set; }
    public string Title { get; set; }
    public string? Summary { get; set; }
    public int SortOrder { get; set; }
}

[Icon(Svg="<svg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 512 512'><path fill='currentColor' d='M464 48c-67.61.29-117.87 9.6-154.24 25.69c-27.14 12-37.76 21.08-37.76 51.84V448c41.57-37.5 78.46-48 224-48V48ZM48 48c67.61.29 117.87 9.6 154.24 25.69c27.14 12 37.76 21.08 37.76 51.84V448c-41.57-37.5-78.46-48-224-48V48Z'/></svg>")]
public class Lesson : AuditBase
{
    [AutoIncrement]
    public int Id { get; set; }
    [References(typeof(Course))]
    public int CourseId { get; set; }
    [References(typeof(CourseSection))]
    public int SectionId { get; set; }
    public string Title { get; set; }
    public LessonType Type { get; set; }
    public string? ContentUrl { get; set; }
    public int DurationSeconds { get; set; }
    public bool IsPreview { get; set; }
    public int SortOrder { get; set; }
}


public enum CourseLevel
{
    Beginner,
    Intermediate,
    Advanced,
}

public enum CourseStatus
{
    Draft,
    PendingReview,
    Published,
    Rejected,
    Archived,
}

public enum LessonType
{
    Video,
    Article,
    Document,
    Quiz,
}

