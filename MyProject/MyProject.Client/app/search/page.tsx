"use client"

import { useState, useEffect } from "react"
import { Filter, Search, SlidersHorizontal, X } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import CourseCard from "@/components/lms/course-card"
import { getCourses, getCategories } from "@/lib/data-source"
import type { CourseViewModel } from "@/lib/data-source"

const levels = ["Beginner", "Intermediate", "Advanced"]
const priceRanges = [
  { label: "Mien phi", min: 0, max: 0 },
  { label: "Duoi 500k", min: 1, max: 499000 },
  { label: "500k - 1tr", min: 500000, max: 999000 },
  { label: "Tren 1tr", min: 1000000, max: Infinity },
]

export default function SearchPage() {
  const [courses, setCourses] = useState<CourseViewModel[]>([])
  const [cats, setCats] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    getCourses().then(r => { if (r.succeeded && r.response) setCourses(r.response) })
    getCategories().then(r => { if (r.succeeded && r.response) setCats(r.response) })
  }, [])
  const [selectedCats, setSelectedCats] = useState<string[]>([])
  const [selectedLevels, setSelectedLevels] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<string>("")
  const [rating, setRating] = useState<number>(0)
  const [searchTerm, setSearchTerm] = useState("")

  const toggle = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]

  const filtered = courses.filter(c => {
    if (selectedCats.length && !selectedCats.includes(c.category)) return false
    if (selectedLevels.length && !selectedLevels.includes(c.level)) return false
    if (priceRange) {
      const range = priceRanges.find(r => r.label === priceRange)
      if (range && (c.price < range.min || c.price > range.max)) return false
    }
    if (rating && c.rating < rating) return false
    if (searchTerm && !c.title.toLowerCase().includes(searchTerm.toLowerCase())) return false
    return true
  })

  const clearAll = () => {
    setSelectedCats([]); setSelectedLevels([]); setPriceRange(""); setRating(0); setSearchTerm("")
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Tim kiem</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Kham pha khoa hoc</h1>
        </div>

        <div className="mb-6 flex gap-3">
          <div className="flex flex-1 items-center rounded-md border border-[#c3c6d7] bg-white px-3">
            <Search className="mr-2 h-4 w-4 text-[#737686]" />
            <input className="h-11 flex-1 border-0 bg-transparent text-sm focus:ring-0" placeholder="Tim theo khoa hoc, giang vien, ky nang..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className={`inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-semibold ${showFilters ? "bg-[#004ac6] text-white" : "border border-[#c3c6d7] text-[#434655] hover:bg-[#f2f4f6]"}`}>
            <SlidersHorizontal className="h-4 w-4" /> Bo loc
          </button>
        </div>

        <div className="flex gap-8">
          {showFilters && (
            <aside className="w-64 shrink-0 space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0b1c30]">Bo loc</span>
                <button onClick={clearAll} className="text-xs font-semibold text-[#004ac6] hover:underline">Xoa tat ca</button>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold text-[#434655]">Danh muc</h3>
                <div className="space-y-2">
                  {cats.map(cat => (
                    <label key={cat} className="flex items-center gap-2 text-sm text-[#57657a] cursor-pointer">
                      <input type="checkbox" checked={selectedCats.includes(cat)} onChange={() => setSelectedCats(toggle(selectedCats, cat))} className="rounded border-[#c3c6d7] text-[#004ac6] focus:ring-[#004ac6]" />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold text-[#434655]">Trinh do</h3>
                <div className="space-y-2">
                  {levels.map(level => (
                    <label key={level} className="flex items-center gap-2 text-sm text-[#57657a] cursor-pointer">
                      <input type="checkbox" checked={selectedLevels.includes(level)} onChange={() => setSelectedLevels(toggle(selectedLevels, level))} className="rounded border-[#c3c6d7] text-[#004ac6] focus:ring-[#004ac6]" />
                      {level}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold text-[#434655]">Khoang gia</h3>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <label key={range.label} className="flex items-center gap-2 text-sm text-[#57657a] cursor-pointer">
                      <input type="radio" name="price" checked={priceRange === range.label} onChange={() => setPriceRange(range.label)} className="border-[#c3c6d7] text-[#004ac6] focus:ring-[#004ac6]" />
                      {range.label}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold text-[#434655]">Danh gia</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(star => (
                    <label key={star} className="flex items-center gap-2 text-sm text-[#57657a] cursor-pointer">
                      <input type="radio" name="rating" checked={rating === star} onChange={() => setRating(star)} className="border-[#c3c6d7] text-[#004ac6] focus:ring-[#004ac6]" />
                      {star} sao tro len
                    </label>
                  ))}
                </div>
              </div>
            </aside>
          )}

          <div className="flex-1">
            <p className="mb-4 text-sm text-[#57657a]">{filtered.length} ket qua</p>
            {filtered.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filtered.map(c => <CourseCard key={c.slug} course={c} />)}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 rounded-lg border border-[#d6dce6] bg-white py-20">
                <Search className="h-12 w-12 text-[#c3c6d7]" />
                <p className="text-[#57657a]">Khong tim thay khoa hoc phu hop</p>
                <button onClick={clearAll} className="text-sm font-semibold text-[#004ac6] hover:underline">Xoa bo loc</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
