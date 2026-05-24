"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import LmsShell from "@/components/lms/lms-shell"
import { getInstructorCourseList } from "@/lib/data-source"

const filters = ["All Courses", "Active", "Drafts", "Archived"]

export default function InstructorCoursesPage() {
  const [activeFilter, setActiveFilter] = useState("All Courses")
  const [search, setSearch] = useState("")
  const [courses, setCourses] = useState<any[]>([])
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getInstructorCourseList()
      if (r.succeeded) setCourses(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  const filtered = courses.filter(c => {
    if (search && !c.title?.toLowerCase().includes(search.toLowerCase())) return false
    if (activeFilter === "Active" && c.status !== "published") return false
    if (activeFilter === "Drafts" && c.status !== "draft") return false
    return true
  })

  const totalActive = courses.filter(c => c.status === "published").length

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <h1 className="text-3xl font-bold text-[#0b1c30]">My Courses</h1>
          <Link
            href="/instructor/courses/new/builder"
            className="flex items-center gap-2 rounded-lg bg-[#004ac6] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:shadow-md"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Create New Course
          </Link>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { label: "Total Active Courses", value: String(totalActive), change: `+2 this month` },
            { label: "Total Students Enrolled", value: String(courses.reduce((s, c) => s + (c.enrollments || 0), 0)), change: "+156 this month" },
            { label: "Average Course Rating", value: courses.length ? (courses.reduce((s, c) => s + (c.rating || 0), 0) / courses.length).toFixed(1) : "0", change: "Based on reviews" },
          ].map((stat) => (
            <div key={stat.label} className="relative overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]">
              <p className="mb-2 text-sm text-[#434655]">{stat.label}</p>
              <p className="text-3xl font-bold text-[#0b1c30]">{stat.value}</p>
              <p className="mt-2 flex items-center gap-1 text-sm text-emerald-600">
                <span className="material-symbols-outlined text-[16px]">trending_up</span> {stat.change}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-6 flex flex-col items-center gap-4 rounded-xl border border-[#c3c6d7]/50 bg-[#e5eeff] p-4 md:flex-row md:justify-between">
          <div className="flex w-full gap-2 overflow-x-auto pb-2 md:w-auto md:pb-0">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  activeFilter === f
                    ? "border border-[#c3c6d7]/50 bg-white text-[#0b1c30] shadow-sm"
                    : "border border-transparent text-[#434655] hover:bg-[#dce9ff]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-[#434655]">search</span>
            <input className="w-full rounded-lg border border-[#c3c6d7]/50 bg-white py-2 pl-10 pr-4 text-sm transition-all focus:border-[#004ac6] focus:outline-none" placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="col-span-full py-12 text-center text-[#434655]">Dang tai...</div>
          ) : filtered.map((course, idx) => (
            <div key={course.id || idx} className="group flex flex-col overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0px_8px_30px_rgba(0,0,0,0.08)]">
              <div className="relative h-48 bg-[#d3e4fe]">
                <div className={`absolute left-3 top-3 rounded-md border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider shadow-sm backdrop-blur-sm ${
                  course.status === "published"
                    ? "border-emerald-200 bg-emerald-100 text-emerald-800"
                    : "border-amber-200 bg-amber-100 text-amber-800"
                }`}>
                  {course.status === "published" ? "ACTIVE" : "DRAFT"}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 line-clamp-2 text-sm font-bold text-[#0b1c30] transition-colors group-hover:text-[#004ac6]">
                  {course.title}
                </h3>
                <div className="mb-4 grid grid-cols-3 gap-2 border-y border-[#c3c6d7]/30 py-3">
                  <div className="text-center">
                    <p className="text-xs text-[#434655]">Students</p>
                    <p className="mt-1 text-sm font-semibold text-[#0b1c30]">{course.enrollments || 0}</p>
                  </div>
                  <div className="border-x border-[#c3c6d7]/30 text-center">
                    <p className="text-xs text-[#434655]">Rating</p>
                    <p className="mt-1 text-sm font-semibold text-[#0b1c30]">{course.rating || "—"}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-[#434655]">Revenue</p>
                    <p className="mt-1 text-sm font-semibold text-[#0b1c30]">{course.revenue ? (course.revenue / 1000000).toFixed(1) + 'M' : '—'}</p>
                  </div>
                </div>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <Link href={`/instructor/courses/${course.id || 1}/builder`} className="text-sm font-semibold text-[#004ac6] hover:underline">
                    {course.status === "published" ? "Edit Course" : "Continue Editing"}
                  </Link>
                  <div className="flex items-center gap-2">
                    <button onClick={() => showToast('Thong ke khoa hoc')} className="rounded-full p-2 text-[#434655] transition-colors hover:bg-[#d3e4fe] hover:text-[#004ac6]">
                      <span className="material-symbols-outlined text-[20px]">bar_chart</span>
                    </button>
                    <button onClick={() => showToast('Các tuỳ chọn: Chinh sua, Nhan ban, Luu tru, Xoa')} className="rounded-full p-2 text-[#434655] transition-colors hover:bg-[#d3e4fe]">
                      <span className="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LmsShell>
  )
}
