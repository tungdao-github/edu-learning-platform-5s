"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getEnrolledStudentList, sendMessageToStudent } from "@/lib/data-source"

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-800",
  "At Risk": "bg-orange-100 text-orange-800",
  Completed: "bg-blue-100 text-blue-800",
}

export default function InstructorStudentsPage() {
  const [students, setStudents] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [courseFilter, setCourseFilter] = useState("All")
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getEnrolledStudentList()
      if (r.succeeded) setStudents(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  const courses = [...new Set(students.map((s: any) => s.course))]

  const filtered = students.filter(
    (s: any) =>
      (s.name?.toLowerCase().includes(search.toLowerCase()) || s.email?.toLowerCase().includes(search.toLowerCase())) &&
      (statusFilter === "All" || s.status === statusFilter) &&
      (courseFilter === "All" || s.course === courseFilter)
  )

  const handleExportCsv = () => {
    const headers = "Name,Email,Progress,Last Active\n"
    const rows = filtered.map((s: any) => `${s.name},${s.email},${s.progress || 0}%,${s.lastActive}`).join("\n")
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'students.csv'; a.click()
    URL.revokeObjectURL(url)
    showToast('Da xuat CSV!')
  }

  const handleSendMessage = async () => {
    const msg = prompt('Nhap tin nhan gui den hoc vien:')
    if (msg) {
      const r = await sendMessageToStudent(0, msg)
      if (r.succeeded) showToast('Da gui tin nhan!')
    }
  }

  return (
    <LmsShell>
      <div className="mx-auto max-w-6xl py-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Students</h1>
            <p className="text-sm text-[#434655]">{students.length} enrolled students across your courses</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleExportCsv} className="rounded border border-[#004ac6] px-4 py-2 text-sm text-[#004ac6]">Export CSV</button>
            <button onClick={handleSendMessage} className="rounded bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white">Send Message</button>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <input className="max-w-xs rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm focus:border-[#004ac6] focus:outline-none" placeholder="Search students..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="rounded border border-[#c3c6d7] bg-white px-3 py-2 text-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="At Risk">At Risk</option>
            <option value="Completed">Completed</option>
          </select>
          <select className="rounded border border-[#c3c6d7] bg-white px-3 py-2 text-sm" value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}>
            <option value="All">All Courses</option>
            {courses.map((c) => <option key={c as string}>{c as string}</option>)}
          </select>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#c3c6d7] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#c3c6d7] bg-[#f8f9ff]">
              <tr>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Student</th>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Course</th>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Progress</th>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Last Active</th>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-[#434655]">Dang tai...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-[#434655]">No students found matching your filters.</td></tr>
              ) : filtered.map((s: any) => (
                <tr key={s.email || s.id} className="border-b border-[#eef0f5] last:border-0 hover:bg-[#f8f9ff]/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5e6e85] text-xs font-bold text-white">{s.name?.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}</div>
                      <div>
                        <p className="font-medium text-[#0b1c30]">{s.name}</p>
                        <p className="text-xs text-[#434655]">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#434655]">{s.course}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-[#d3e4fe]"><div className="h-full rounded-full bg-[#004ac6]" style={{ width: `${s.progress || 0}%` }} /></div>
                      <span className="text-xs text-[#434655]">{s.progress || 0}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#434655]">{s.lastActive}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${(statusColors[s.status] || 'bg-gray-100 text-gray-800')}`}>{s.status || 'Active'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </LmsShell>
  )
}
