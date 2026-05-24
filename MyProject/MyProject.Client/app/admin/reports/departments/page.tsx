"use client"

import { useEffect, useState } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getAdminDepartmentData } from "@/lib/data-source"

export default function DepartmentalAnalysisPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { getAdminDepartmentData().then(r => { if (r.succeeded) setData(r.response); setLoading(false) }) }, [])

  const departments = data?.departments ?? []
  const barData = departments.map((d: any) => ({ name: d.name.substring(0, 7), value: d.students, color: "bg-[#004ac6]" }))
  const maxVal = Math.max(...barData.map((d: any) => d.value), 1)
  const totalStudents = departments.reduce((s: number, d: any) => s + d.students, 0)

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Departmental Analysis</h1>
            <p className="text-sm text-[#434655]">Comparative performance across divisions</p>
          </div>
          <button className="rounded-lg bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003ea8]">Export Analysis</button>
        </div>

        <div className="mb-6 grid grid-cols-4 gap-4">
          {loading ? Array.from({length:4}).map((_,i) => <div key={i} className="rounded-xl border border-[#c3c6d7]/30 bg-white p-5 animate-pulse"><div className="h-4 w-28 bg-[#e0e3e5] rounded" /><div className="mt-1 h-6 w-20 bg-[#e0e3e5] rounded" /></div>) : (
            <>
              <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-5">
                <p className="text-xs text-[#434655]">Top Performing Dept</p>
                <p className="mt-1 text-xl font-bold text-[#006a61]">{data?.topDept}</p>
                <p className="mt-1 text-xs text-[#006a61]">+8.4%</p>
              </div>
              <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-5">
                <p className="text-xs text-[#434655]">Avg Course Rating</p>
                <p className="mt-1 text-xl font-bold text-[#004ac6]">{data?.avgRating}</p>
                <p className="mt-1 text-xs text-[#006a61]">from 12,400 reviews</p>
              </div>
              <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-5">
                <p className="text-xs text-[#434655]">Total Faculty</p>
                <p className="mt-1 text-xl font-bold text-[#0b1c30]">{data?.totalFaculty}</p>
              </div>
              <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-5">
                <p className="text-xs text-[#434655]">Active Departments</p>
                <p className="mt-1 text-xl font-bold text-[#784b00]">{data?.activeDepts}</p>
              </div>
            </>
          )}
        </div>

        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6 lg:col-span-2">
            <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Students by Department</h3>
            <div className="space-y-4">
              {barData.map((d: any) => (
                <div key={d.name}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-[#0b1c30]">{d.name}</span>
                    <span className="font-medium text-[#434655]">{d.value.toLocaleString()}</span>
                  </div>
                  <div className="group relative h-8 overflow-hidden rounded-lg bg-[#d3e4fe]">
                    <div className={`h-full rounded-lg ${d.color} transition-all`} style={{ width: `${(d.value / maxVal) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
            <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Enrollment Distribution</h3>
            <div className="flex flex-col items-center space-y-4">
              <div className="flex items-center justify-center">
                <svg className="h-40 w-40" viewBox="0 0 40 40">
                  <circle r="15.9" cx="20" cy="20" fill="transparent" stroke="#d3e4fe" strokeWidth="8" />
                  {departments.slice(0, 2).map((d: any, i: number) => (
                    <circle key={d.name} r="15.9" cx="20" cy="20" fill="transparent" stroke={i === 0 ? '#004ac6' : '#2563eb'} strokeWidth="8" strokeDasharray={`${(d.students / totalStudents) * 100} 100`} strokeDashoffset="25" transform="rotate(-90 20 20)" style={{ strokeDashoffset: 25 - (i === 0 ? 0 : (departments[0]?.students / totalStudents) * 100) }} />
                  ))}
                </svg>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { label: departments[0]?.name || "CS", pct: departments[0] ? `${Math.round(departments[0].students / totalStudents * 100)}%` : "", color: "#004ac6" },
                  { label: departments[1]?.name || "Business", pct: departments[1] ? `${Math.round(departments[1].students / totalStudents * 100)}%` : "", color: "#2563eb" },
                  { label: "Other Depts", pct: departments.length > 2 ? `${Math.round((totalStudents - (departments[0]?.students||0) - (departments[1]?.students||0)) / totalStudents * 100)}%` : "", color: "#d3e4fe" },
                ].filter(l => l.pct).map((l) => (
                  <div key={l.label} className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded" style={{ backgroundColor: l.color }} />
                    <span className="text-[#434655]">{l.label}</span>
                    <span className="ml-auto font-medium text-[#0b1c30]">{l.pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white">
          <div className="border-b border-[#c3c6d7]/30 px-6 py-4">
            <h3 className="text-lg font-bold text-[#0b1c30]">Detailed Departmental Ledger</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#e5eeff] text-xs font-medium uppercase text-[#434655]">
                  <th className="px-6 py-3">Department</th>
                  <th className="px-6 py-3">Head of Dept</th>
                  <th className="px-6 py-3">Courses</th>
                  <th className="px-6 py-3">Students</th>
                  <th className="px-6 py-3">Avg Rating</th>
                  <th className="px-6 py-3">Retention</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c3c6d7]/20">
                {departments.map((d: any) => (
                  <tr key={d.name} className="transition-colors hover:bg-[#f2f4f6]">
                    <td className="px-6 py-4 font-medium text-[#0b1c30]">{d.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#434655] text-[10px] font-bold text-white">{d.headInit}</div>
                        <span className="text-[#434655]">{d.head}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">{d.courses}</td>
                    <td className="px-6 py-4">{d.students.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outfilled text-[#F59E0B] text-sm">star</span>
                        {d.rating}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-medium ${d.retention >= 85 ? "text-[#006a61]" : "text-[#434655]"}`}>{d.retention}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
