import Link from "next/link"
import { Clock, Star, UsersRound } from "lucide-react"
import { formatVnd } from "@/lib/lms-data"
import type { CourseViewModel } from "@/lib/data-source"

type CourseCardCourse = Pick<CourseViewModel, 'slug' | 'title' | 'tagline' | 'level' | 'price' | 'rating' | 'students' | 'duration' | 'image' | 'badge'> & { originalPrice?: number }

export default function CourseCard({ course }: { course: CourseCardCourse }) {
  return (
    <article className="overflow-hidden rounded-lg border border-[#d6dce6] bg-white shadow-sm">
      <img className="h-44 w-full object-cover" src={course.image} alt={course.title} />
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded bg-[#dbe1ff] px-2 py-1 text-xs font-bold uppercase tracking-wide text-[#003ea8]">
            {course.badge}
          </span>
          <span className="text-sm font-medium text-[#57657a]">{course.level}</span>
        </div>
        <div>
          <Link href={`/courses/${course.slug}`} className="text-lg font-bold leading-6 text-[#191c1e] hover:text-[#004ac6]">
            {course.title}
          </Link>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#57657a]">{course.tagline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-[#434655]">
          <span className="inline-flex items-center gap-1">
            <Star className="h-4 w-4 fill-[#ffb95f] text-[#996100]" />
            {course.rating}
          </span>
          <span className="inline-flex items-center gap-1">
            <UsersRound className="h-4 w-4" />
            {course.students.toLocaleString("vi-VN")}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {course.duration}
          </span>
        </div>
        <div className="flex items-end justify-between gap-3 border-t border-[#e0e3e5] pt-4">
          <div>
            <div className="font-bold text-[#004ac6]">{formatVnd(course.price)}</div>
            {course.originalPrice ? (
              <div className="text-sm text-[#737686] line-through">{formatVnd(course.originalPrice)}</div>
            ) : null}
          </div>
          <Link
            href={`/courses/${course.slug}`}
            className="rounded-md border border-[#004ac6] px-3 py-2 text-sm font-semibold text-[#004ac6] hover:bg-[#dbe1ff]"
          >
            Chi tiet
          </Link>
        </div>
      </div>
    </article>
  )
}
