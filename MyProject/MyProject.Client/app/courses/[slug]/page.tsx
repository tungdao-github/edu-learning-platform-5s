import Link from "next/link"
import { notFound } from "next/navigation"
import { CheckCircle2, Clock, FileText, LockKeyhole, PlayCircle, Star, UsersRound } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { courses, formatVnd, getCourse as mockGetCourse } from "@/lib/lms-data"

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }))
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const course = mockGetCourse(slug)

  if (!course) notFound()

  return (
    <LmsShell>
      <section className="bg-[#0b1c30] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[1.2fr_.8fr] lg:px-8">
          <div>
            <div className="mb-4 inline-flex rounded bg-[#dbe1ff] px-3 py-1 text-sm font-bold text-[#003ea8]">{course.badge}</div>
            <h1 className="text-4xl font-bold leading-tight">{course.title}</h1>
            <p className="mt-4 text-lg leading-8 text-[#d5e3fc]">{course.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-[#eff1f3]">
              <span className="inline-flex items-center gap-1"><Star className="h-4 w-4 fill-[#ffb95f] text-[#ffb95f]" /> {course.rating} ({course.reviews} danh gia)</span>
              <span className="inline-flex items-center gap-1"><UsersRound className="h-4 w-4" /> {course.students.toLocaleString("vi-VN")} hoc vien</span>
              <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {course.duration}</span>
            </div>
          </div>
          <aside className="rounded-lg bg-white p-4 text-[#191c1e] shadow-lg">
            <img className="h-48 w-full rounded-md object-cover" src={course.image} alt={course.title} />
            <div className="mt-4 text-3xl font-bold text-[#004ac6]">{formatVnd(course.price)}</div>
            {course.originalPrice ? <div className="text-sm text-[#737686] line-through">{formatVnd(course.originalPrice)}</div> : null}
            <div className="mt-4 grid gap-2">
              <Link href="/checkout" className="inline-flex h-11 items-center justify-center rounded-md bg-[#004ac6] font-semibold text-white hover:bg-[#003ea8]">
                Mua ngay
              </Link>
              <Link href="/cart" className="flex h-11 items-center justify-center rounded-md border border-[#004ac6] font-semibold text-[#004ac6] hover:bg-[#dbe1ff]">Them vao gio hang</Link>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-[#57657a]">
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-[#006a61]" /> Truy cap tron doi</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-[#006a61]" /> Chung chi hoan thanh</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-[#006a61]" /> Tai lieu va quiz kem theo</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[1fr_320px] lg:px-8">
        <div className="space-y-8">
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="text-2xl font-bold text-[#0b1c30]">Ban se hoc duoc gi</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {course.outcomes.map((item) => (
                <div key={item} className="flex gap-3 text-[#434655]">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#006a61]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="text-2xl font-bold text-[#0b1c30]">Chuong trinh hoc</h2>
            <div className="mt-5 divide-y divide-[#e0e3e5]">
              {course.sections.map((section) => (
                <div key={section.title} className="py-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-bold text-[#0b1c30]">{section.title}</h3>
                    <span className="text-sm text-[#57657a]">{section.duration}</span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {section.lessons.map((lesson) => (
                      <div key={lesson.title} className="flex items-center justify-between gap-4 rounded-md bg-[#f7f9fb] px-3 py-2 text-sm">
                        <span className="flex items-center gap-2 text-[#434655]">
                          {lesson.preview ? <PlayCircle className="h-4 w-4 text-[#004ac6]" /> : <LockKeyhole className="h-4 w-4 text-[#737686]" />}
                          {lesson.title}
                        </span>
                        <span className="text-[#737686]">{lesson.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <aside className="h-fit rounded-lg border border-[#d6dce6] bg-white p-6">
          <h2 className="text-xl font-bold text-[#0b1c30]">Giang vien</h2>
          <div className="mt-4 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-[#dbe1ff] font-bold text-[#003ea8]">
              {course.instructor.slice(0, 1)}
            </div>
            <div>
              <div className="font-bold">{course.instructor}</div>
              <div className="text-sm text-[#57657a]">{course.instructorTitle}</div>
            </div>
          </div>
          <div className="mt-5 flex gap-2 rounded-md bg-[#f7f9fb] p-3 text-sm text-[#57657a]">
            <FileText className="h-5 w-5 text-[#004ac6]" />
            Course builder se quan ly sections, lessons, upload video/PDF va quiz trong module giang vien.
          </div>
        </aside>
      </section>
    </LmsShell>
  )
}
