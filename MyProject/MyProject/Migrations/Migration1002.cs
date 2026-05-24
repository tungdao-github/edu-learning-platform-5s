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
using MyProject.ServiceModel;

namespace MyProject.Migrations;

public class Migration1002 : MigrationBase
{

    public class Enrollment : AuditBase
    {
        [AutoIncrement]
        public int Id { get; set; }
        [References(typeof(Course))]
        public int CourseId { get; set; }
        public string StudentId { get; set; }
        public decimal ProgressPercent { get; set; }
        public DateTime? CompletedDate { get; set; }
        public string? CertificateUrl { get; set; }
    }
    
    public class LessonProgress : AuditBase
    {
        [AutoIncrement]
        public int Id { get; set; }
        [References(typeof(Enrollment))]
        public int EnrollmentId { get; set; }
        [References(typeof(Lesson))]
        public int LessonId { get; set; }
        public bool IsCompleted { get; set; }
        public int? LastPositionSeconds { get; set; }
        public DateTime? CompletedDate { get; set; }
    }
    

    public override void Up()
    {
        Db.CreateTable<Enrollment>();
        Db.CreateTable<LessonProgress>();
    }

    public override void Down()
    {
        Db.DropTable<LessonProgress>();
        Db.DropTable<Enrollment>();
    }
}
