"use client"

import { useState } from "react"
import Link from "next/link"
import LmsShell from "@/components/lms/lms-shell"
import { categories, allCourses } from "@/lib/lms-data"

export default function DiscoverPage() {
  const [sort, setSort] = useState("Most Popular")
  const courseList = allCourses

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row">
          <aside className="w-full shrink-0 space-y-6 md:w-64">
            <div>
              <h2 className="mb-3 border-b border-[#c3c6d7] pb-2 text-sm font-semibold text-[#0b1c30]">Filters</h2>
            </div>
            <div>
              <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-[#434655]">Category</h3>
              {categories.slice(0, 5).map((c) => (
                <label key={c} className="group flex cursor-pointer items-center gap-2 py-1">
                  <input type="checkbox" className="h-4 w-4 rounded border-[#737686] text-[#004ac6]" />
                  <span className="text-sm text-[#0b1c30] transition-colors group-hover:text-[#004ac6]">{c}</span>
                </label>
              ))}
            </div>
            <div className="border-t border-[#c3c6d7] pt-4">
              <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-[#434655]">Level</h3>
              {["Beginner", "Intermediate", "Advanced"].map((l) => (
                <label key={l} className="group flex cursor-pointer items-center gap-2 py-1">
                  <input type="checkbox" className="h-4 w-4 rounded border-[#737686] text-[#004ac6]" />
                  <span className="text-sm text-[#0b1c30] transition-colors group-hover:text-[#004ac6]">{l}</span>
                </label>
              ))}
            </div>
            <div className="border-t border-[#c3c6d7] pt-4">
              <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-[#434655]">Price</h3>
              {["Free", "Paid"].map((p) => (
                <label key={p} className="group flex cursor-pointer items-center gap-2 py-1">
                  <input type="radio" name="price" className="h-4 w-4 border-[#737686] text-[#004ac6]" />
                  <span className="text-sm text-[#0b1c30] transition-colors group-hover:text-[#004ac6]">{p}</span>
                </label>
              ))}
            </div>
          </aside>

          <section className="flex-1">
            <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h1 className="text-2xl font-bold text-[#0b1c30]">Discover Courses</h1>
                <p className="text-sm text-[#434655]">Showing {courseList.length} courses</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#434655]">Sort by:</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm">
                  <option>Most Popular</option><option>Highest Rated</option><option>Newest</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courseList.map((course) => (
                <Link key={course.slug} href={`/courses/${course.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.05)] transition-shadow duration-300 hover:shadow-[0px_10px_30px_rgba(0,0,0,0.1)]">
                  <div className="relative h-48 w-full overflow-hidden bg-[#d3e4fe]">
                    <div className="absolute left-3 top-3 flex items-center gap-1 rounded bg-[#5e6e85] px-2 py-1 text-xs text-white shadow-sm">
                      <span className="material-symbols-outlined text-[14px]">local_fire_department</span>
                      {course.badge}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex-1">
                      <h3 className="line-clamp-2 text-sm font-semibold text-[#0b1c30] transition-colors group-hover:text-[#004ac6]">{course.title}</h3>
                      <p className="mt-1 text-xs text-[#434655]">{course.instructor}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#5e6e85]">{course.rating}</span>
                      <div className="flex text-[#ffb95f]">{[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-sm">{i < Math.round(course.rating) ? "star" : "star"}</span>)}</div>
                      <span className="text-xs text-[#434655]">({course.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#c3c6d7]/30 pt-3">
                      <span className="text-lg font-bold text-[#0b1c30]">{course.price.toLocaleString("vi-VN")}đ</span>
                      <button className="rounded-full p-2 text-[#004ac6] transition-colors hover:bg-[#e5eeff]">
                        <span className="material-symbols-outlined">bookmark_border</span>
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </LmsShell>
  )
}
