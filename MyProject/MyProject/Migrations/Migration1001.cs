using System.Data;
using ServiceStack;
using ServiceStack.DataAnnotations;
using ServiceStack.OrmLite;
using System;
using System.IO;
using System.Collections;
using System.Collections.Generic;
using System.Runtime.Serialization;
using MyProject;

namespace MyProject.Migrations;

public class Migration1001 : MigrationBase
{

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
    

    public override void Up()
    {
        Db.CreateTable<Course>();
        Db.CreateTable<CourseSection>();
        Db.CreateTable<Lesson>();
    }

    public override void Down()
    {
        Db.DropTable<Lesson>();
        Db.DropTable<CourseSection>();
        Db.DropTable<Course>();
    }
}