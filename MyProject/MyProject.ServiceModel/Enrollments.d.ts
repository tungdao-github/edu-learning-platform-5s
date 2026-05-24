/// <reference path="./api.d.ts" />
export type Config = {
  prompt:    "LMS Enrollments and Progress Tracking"
  api:       "~/MyProject.ServiceModel/Enrollments.cs"
  migration: "~/MyProject/Migrations/Migration1002.cs"
  tip:       "Remove Enrollments Feature: npx okai rm Enrollments.d.ts",
}

@Delete.validateHasRole("Admin")
@tag("Learning")
@validateIsAuthenticated()
export class Enrollment extends AuditBase {
  @autoIncrement()
  id: number
  @references("typeof(Course)")
  courseId: number
  @validateNotEmpty()
  studentId: string
  @validateInclusiveBetween(0,100)
  progressPercent: decimal
  completedDate?: DateTime
  certificateUrl?: string
}

@Delete.validateHasRole("Admin")
@tag("Learning")
@validateIsAuthenticated()
export class LessonProgress extends AuditBase {
  @autoIncrement()
  id: number
  @references("typeof(Enrollment)")
  enrollmentId: number
  @references("typeof(Lesson)")
  lessonId: number
  isCompleted: bool
  lastPositionSeconds?: int
  completedDate?: DateTime
}
