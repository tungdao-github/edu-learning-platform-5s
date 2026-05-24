/// <reference path="./api.d.ts" />
export type Config = {
  prompt:    "LMS Courses, Sections and Lessons"
  api:       "~/MyProject.ServiceModel/Courses.cs"
  migration: "~/MyProject/Migrations/Migration1001.cs"
  tip:       "Remove Courses Feature: npx okai rm Courses.d.ts",
}

export enum CourseLevel {
  Beginner,
  Intermediate,
  Advanced,
}

export enum CourseStatus {
  Draft,
  PendingReview,
  Published,
  Rejected,
  Archived,
}

export enum LessonType {
  Video,
  Article,
  Document,
  Quiz,
}

@Delete.validateHasRole("Admin")
@tag("Learning")
@validateHasRole("Instructor")
export class Course extends AuditBase {
  @autoIncrement()
  id: number
  @index({unique:true})
  @validateNotEmpty()
  slug: string
  @validateNotEmpty()
  title: string
  @validateNotEmpty()
  tagline: string
  @input({type:"textarea"})
  description: string
  @validateNotEmpty()
  category: string
  level: CourseLevel
  language: string
  @validateGreaterThanOrEqual(0)
  price: decimal
  @validateGreaterThanOrEqual(0)
  salePrice?: decimal
  thumbnailUrl?: string
  previewVideoUrl?: string
  status: CourseStatus
  reviewNote?: string
}

@Delete.validateHasRole("Instructor")
@tag("Learning")
@validateHasRole("Instructor")
export class CourseSection extends AuditBase {
  @autoIncrement()
  id: number
  @references("typeof(Course)")
  courseId: number
  @validateNotEmpty()
  title: string
  summary?: string
  @validateGreaterThanOrEqual(0)
  sortOrder: int
}

@Delete.validateHasRole("Instructor")
@tag("Learning")
@validateHasRole("Instructor")
export class Lesson extends AuditBase {
  @autoIncrement()
  id: number
  @references("typeof(Course)")
  courseId: number
  @references("typeof(CourseSection)")
  sectionId: number
  @validateNotEmpty()
  title: string
  type: LessonType
  contentUrl?: string
  @validateGreaterThanOrEqual(0)
  durationSeconds: int
  isPreview: bool
  @validateGreaterThanOrEqual(0)
  sortOrder: int
}
