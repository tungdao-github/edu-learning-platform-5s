import Link from "next/link"
import { Clock, PlayCircle } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { allCourses } from "@/lib/lms-data"

export default async function LearnDashboard() {
  const enrolledCourses = allCourses.slice(0, 3).map(c => ({
    ...c,
    progress: [45, 72, 100][Math.floor(Math.random() * 3)],
  }))

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0b1c30]">Khoa hoc cua toi</h1>
          <p className="mt-1 text-[#434655]">Tiep tuc hoc tap tu noi ban da dung lai.</p>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#c3c6d7] py-20 text-center">
            <PlayCircle className="mb-4 h-16 w-16 text-[#c3c6d7]" />
            <h2 className="text-xl font-bold text-[#0b1c30]">Ban chua dang ky khoa hoc nao</h2>
            <p className="mt-1 text-[#434655]">Kham pha cac khoa hoc va bat dau hoc ngay hom nay.</p>
            <Link
              href="/courses"
              className="mt-6 rounded-lg bg-[#004ac6] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#003ea8]"
            >
              Kham pha khoa hoc
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {enrolledCourses.map((course, idx) => (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}`}
                className="group overflow-hidden rounded-xl border border-[#c3c6d7]/50 bg-white shadow-sm transition-all hover:shadow-md"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="h-2 overflow-hidden rounded-full bg-white/30">
                      <div
                        className="h-full rounded-full bg-[#006a61] transition-all"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#0b1c30] group-hover:text-[#004ac6]">
                    {course.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-3 text-sm text-[#434655]">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </span>
                    <span>{course.progress}% hoan thanh</span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#006a61]">{course.progress}%</span>
                      <span className="text-[#434655]">{course.level}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </LmsShell>
  )
}
