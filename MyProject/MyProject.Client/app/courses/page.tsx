"use client"

import { useState, useEffect } from "react"
import { Filter, Search } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import CourseCard from "@/components/lms/course-card"
import { getCourses, getCategories } from "@/lib/data-source"
import type { CourseViewModel } from "@/lib/data-source"

export default function CoursesPage() {
  const [courses, setCourses] = useState<CourseViewModel[]>([])
  const [cats, setCats] = useState<string[]>([])
  const [search, setSearch] = useState("")
  const [selectedCat, setSelectedCat] = useState("")
  const [showFilter, setShowFilter] = useState(false)

  useEffect(() => {
    getCourses().then(r => { if (r.succeeded && r.response) setCourses(r.response) })
    getCategories().then(r => { if (r.succeeded && r.response) setCats(r.response) })
  }, [])

  const filtered = courses.filter(c => {
    if (search && !c.title?.toLowerCase().includes(search.toLowerCase()) && !c.instructor?.toLowerCase().includes(search.toLowerCase())) return false
    if (selectedCat && c.category !== selectedCat) return false
    return true
  })

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Browse</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Tim khoa hoc phu hop</h1>
          <p className="mt-3 max-w-2xl leading-7 text-[#57657a]">
            {filtered.length} khoa hoc phu hop voi tim kiem cua ban.
          </p>
        </div>
        <div className="mb-8 grid gap-4 rounded-lg border border-[#d6dce6] bg-white p-4 md:grid-cols-[1fr_auto]">
          <div className="flex items-center rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3">
            <Search className="mr-2 h-5 w-5 text-[#737686]" />
            <input className="h-11 flex-1 border-0 bg-transparent p-0 text-sm focus:ring-0" placeholder="Tim theo khoa hoc, giang vien, ky nang" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button onClick={() => setShowFilter(!showFilter)} className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#004ac6] px-5 font-semibold text-white">
            <Filter className="h-5 w-5" />
            {showFilter ? 'An loc' : 'Loc nang cao'}
          </button>
        </div>
        {showFilter && (
          <div className="mb-4 rounded-lg border border-[#d6dce6] bg-white p-4">
            <label className="text-sm font-semibold text-[#434655]">Khoang gia</label>
            <div className="mt-2 flex gap-3">
              <input type="number" placeholder="Tu (VND)" className="h-10 w-40 rounded-md border border-[#c3c6d7] px-3 text-sm" />
              <input type="number" placeholder="Den (VND)" className="h-10 w-40 rounded-md border border-[#c3c6d7] px-3 text-sm" />
            </div>
          </div>
        )}
        <div className="mb-6 flex flex-wrap gap-2">
          <button onClick={() => setSelectedCat("")} className={`rounded-md border px-3 py-2 text-sm font-semibold ${!selectedCat ? 'bg-[#004ac6] text-white border-[#004ac6]' : 'border-[#c3c6d7] bg-white text-[#434655]'}`}>Tat ca</button>
          {cats.map((category) => (
            <button key={category} onClick={() => setSelectedCat(selectedCat === category ? "" : category)} className={`rounded-md border px-3 py-2 text-sm font-semibold ${selectedCat === category ? 'bg-[#004ac6] text-white border-[#004ac6]' : 'border-[#c3c6d7] bg-white text-[#434655]'}`}>
              {category}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((course) => <CourseCard key={course.slug} course={course} />)}
        </div>
        {filtered.length === 0 && <div className="py-20 text-center text-sm text-[#737686]">Khong tim thay khoa hoc phu hop.</div>}
      </section>
    </LmsShell>
  )
}
