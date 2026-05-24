"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getCoursePerformance } from "@/lib/data-source"

export default function CoursePerformancePage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getCoursePerformance()
      if (r.succeeded) setData(r.response)
      setLoading(false)
    })()
  }, [])

  const kpis = data?.kpis ?? [
    { label: "Avg Completion", value: "78%", delta: "+2.4%", color: "text-[#006a61]" },
    { label: "Student NPS", value: "42", delta: "Stable", color: "text-[#004ac6]" },
    { label: "Active Courses", value: "1,204", delta: "", color: "text-[#0b1c30]" },
    { label: "Avg Time-to-Complete", value: "14w", delta: "-1w", color: "text-[#006a61]" },
  ]
  const categories = data?.categories ?? [
    { name: "Computer Science", pct: 85, color: "bg-[#004ac6]" },
    { name: "Business", pct: 72, color: "bg-[#2563eb]" },
    { name: "Humanities", pct: 64, color: "bg-[#006a61]" },
    { name: "Natural Sciences", pct: 58, color: "bg-[#784b00]" },
    { name: "Arts", pct: 45, color: "bg-[#996100]" },
  ]
  const courses = data?.courses ?? []

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Course Performance</h1>
            <p className="text-sm text-[#434655]">Fall Term 2024 &middot; Institutional Overview</p>
          </div>
          <div className="flex gap-3">
            <select className="rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm"><option>All Categories</option><option>STEM</option><option>Humanities</option></select>
            <select className="rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm"><option>All Levels</option><option>Beginner</option><option>Advanced</option></select>
            <select className="rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm"><option>Fall 2024</option><option>Spring 2024</option></select>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-[#434655]">Dang tai...</div>
        ) : (
          <>
            <div className="mb-6 grid grid-cols-4 gap-4">
              {kpis.map((k: any) => (
                <div key={k.label} className="rounded-xl border border-[#c3c6d7]/30 bg-white p-5">
                  <p className="text-xs text-[#434655]">{k.label}</p>
                  <p className={`mt-1 text-2xl font-bold ${k.color}`}>{k.value}</p>
                  {k.delta && <p className="mt-1 text-xs text-[#006a61]">{k.delta}</p>}
                </div>
              ))}
            </div>

            <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
                <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Engagement by Category</h3>
                <div className="space-y-4">
                  {categories.map((c: any) => (
                    <div key={c.name}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="text-[#0b1c30]">{c.name}</span>
                        <span className="font-medium text-[#434655]">{c.pct}%</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-[#d3e4fe]">
                        <div className={`h-full rounded-full ${c.color} transition-all`} style={{ width: `${c.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
                <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Grade Distribution</h3>
                <div className="flex h-48 items-end justify-around gap-2">
                  {[{ grade: "A", pct: 35, color: "bg-[#006a61]" }, { grade: "B", pct: 40, color: "bg-[#004ac6]" }, { grade: "C", pct: 15, color: "bg-[#996100]" }, { grade: "D", pct: 7, color: "bg-[#784b00]" }, { grade: "F", pct: 3, color: "bg-[#ba1a1a]" }].map((g) => (
                    <div key={g.grade} className="flex flex-col items-center">
                      <div className="flex items-end" style={{ height: `${g.pct * 2}px` }}>
                        <div className={`w-10 rounded-t-lg ${g.color}`} style={{ height: `${g.pct * 2}px` }} />
                      </div>
                      <span className="mt-2 text-xs font-medium text-[#434655]">{g.grade}</span>
                      <span className="text-xs text-[#434655]">{g.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white">
              <div className="flex items-center justify-between border-b border-[#c3c6d7]/30 px-6 py-4">
                <h3 className="text-lg font-bold text-[#0b1c30]">Course Detail Report</h3>
                <button className="rounded-lg bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003ea8]">Export CSV</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-[#e5eeff] text-xs font-medium uppercase text-[#434655]">
                      <th className="px-6 py-3">Course Name</th>
                      <th className="px-6 py-3">Students</th>
                      <th className="px-6 py-3">Rating</th>
                      <th className="px-6 py-3">Revenue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#c3c6d7]/20">
                    {courses.map((c: any) => (
                      <tr key={c.title} className="transition-colors hover:bg-[#f2f4f6]">
                        <td className="px-6 py-4 font-medium text-[#0b1c30]">{c.title}</td>
                        <td className="px-6 py-4">{c.students?.toLocaleString() || 0}</td>
                        <td className="px-6 py-4"><span className="font-medium text-[#006a61]">{c.rating || '—'}</span></td>
                        <td className="px-6 py-4 font-bold">{(c.revenue || 0).toLocaleString()} VND</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </LmsShell>
  )
}
