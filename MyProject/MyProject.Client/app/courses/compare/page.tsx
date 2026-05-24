"use client"

import { useState, useEffect } from "react"
import { CheckCircle2, XCircle } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getCourses } from "@/lib/data-source"
import type { CourseViewModel } from "@/lib/data-source"

const formatVnd = (value: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(value)

const specs = [
  { key: "price", label: "Gia" },
  { key: "category", label: "Danh muc" },
  { key: "level", label: "Trinh do" },
  { key: "language", label: "Ngon ngu" },
  { key: "duration", label: "Thoi luong" },
  { key: "rating", label: "Danh gia" },
  { key: "students", label: "Hoc vien" },
  { key: "instructor", label: "Giang vien" },
  { key: "badge", label: "Huy hieu" },
]

export default function ComparePage() {
  const [courses, setCourses] = useState<CourseViewModel[]>([])
  const [selected, setSelected] = useState<string[]>([])

  useEffect(() => {
    getCourses().then(r => {
      if (r.succeeded && r.response) {
        setCourses(r.response)
        if (r.response.length >= 2) setSelected(r.response.slice(0, 2).map(c => c.slug))
      }
    })
  }, [])

  const toggleCourse = (slug: string) => {
    if (selected.includes(slug)) {
      setSelected(selected.filter(s => s !== slug))
    } else if (selected.length < 4) {
      setSelected([...selected, slug])
    }
  }

  const compareCourses = courses.filter(c => selected.includes(c.slug))

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">So sanh</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">So sanh khoa hoc</h1>
          <p className="mt-3 text-[#57657a]">Chon toi da 4 khoa hoc de so sanh chi tiet.</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {courses.map(c => (
            <button key={c.slug} onClick={() => toggleCourse(c.slug)} disabled={!selected.includes(c.slug) && selected.length >= 4}
              className={`rounded-md border px-3 py-2 text-sm font-semibold transition-colors ${selected.includes(c.slug) ? "border-[#004ac6] bg-[#dbe1ff] text-[#003ea8]" : "border-[#c3c6d7] text-[#434655] hover:bg-[#f2f4f6] disabled:opacity-40"}`}>
              {c.title.slice(0, 30)}...
            </button>
          ))}
        </div>

        {compareCourses.length >= 2 ? (
          <div className="overflow-x-auto rounded-lg border border-[#d6dce6] bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e0e3e5] bg-[#f7f9fb]">
                  <th className="w-40 px-5 py-4 text-left font-semibold text-[#57657a]">Tieu chi</th>
                  {compareCourses.map(c => (
                    <th key={c.slug} className="px-5 py-4 text-left font-bold text-[#0b1c30] min-w-[200px]">{c.title}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e0e3e5]">
                {specs.map(spec => (
                  <tr key={spec.key} className="hover:bg-[#f7f9fb]">
                    <td className="px-5 py-4 font-semibold text-[#57657a]">{spec.label}</td>
                    {compareCourses.map(c => {
                      let val: any = (c as any)[spec.key]
                      if (spec.key === "price") val = formatVnd(val)
                      if (spec.key === "students") val = val.toLocaleString("vi-VN")
                      if (spec.key === "rating") val = `${val}/5`
                      return <td key={c.slug} className="px-5 py-4 text-[#434655]">{val}</td>
                    })}
                  </tr>
                ))}
                <tr className="bg-[#f7f9fb]">
                  <td className="px-5 py-4 font-semibold text-[#57657a]">Hoc thu</td>
                  {compareCourses.map(c => (
                    <td key={c.slug} className="px-5 py-4">
                      {c.sections?.[0]?.lessons?.some(l => l.preview) ? (
                        <span className="inline-flex items-center gap-1 text-[#006a61]"><CheckCircle2 className="h-4 w-4" />Co</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#ba1a1a]"><XCircle className="h-4 w-4" />Khong</span>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-lg border border-[#d6dce6] bg-white py-20 text-center text-[#57657a]">
            Chon it nhat 2 khoa hoc de so sanh
          </div>
        )}
      </section>
    </LmsShell>
  )
}
