"use client"

import { useState } from "react"
import Link from "next/link"
import { allCourses } from "@/lib/lms-data"
import LmsShell from "@/components/lms/lms-shell"

const topCourses = [
  { icon: "code", name: "Advanced Web Architecture", status: "Published", students: 842, revenue: "$8,420" },
  { icon: "design_services", name: "UI/UX Principles", status: "Published", students: 315, revenue: "$3,150" },
  { icon: "data_object", name: "Data Structures in JS", status: "Draft", students: null, revenue: null },
]

const activities = [
  { initials: "JD", name: "John Doe", time: "2h ago", rating: 4, text: "Great content on the Web Architecture course..." },
  { initials: "MR", name: "Maria R.", time: "5h ago", tag: "Q&A", text: "Is there a recommended tool for high-fidelity mockups?" },
  { initials: "AL", name: "Alex Lee", time: "1d ago", rating: 5, text: "Absolutely brilliant course! The pacing is perfect." },
]

export default function InstructorDashboard() {
  const [period, setPeriod] = useState("Last 6 Months")
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-[#0b1c30]">Welcome back, Sarah</h1>
            <p className="mt-1 text-[#434655]">Here&apos;s what&apos;s happening with your courses today.</p>
          </div>
          <Link href="/instructor/courses" className="flex items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-90">
            <span className="material-symbols-outlined text-[18px]">add</span>
            Create New Course
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Revenue", value: "$12,450", change: "+12%", icon: "payments", color: "text-[#996100]" },
            { label: "Active Students", value: "1,240", change: "+5%", icon: "group", color: "text-[#004ac6]" },
            { label: "Total Courses", value: "8", change: "Published", icon: "library_books", color: "text-[#006a61]" },
            { label: "Avg Rating", value: "4.8", change: "/ 5.0", icon: "star", color: "text-[#F59E0B]" },
          ].map((s) => (
            <div key={s.label} className="relative h-32 overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white p-5 shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-[#434655]">{s.label}</span>
                <span className={`rounded-md p-1 ${s.color} bg-[${s.color}]/10`}><span className="material-symbols-outlined text-[18px]">{s.icon}</span></span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#0b1c30]">{s.value}</span>
                <span className="flex items-center rounded-full bg-[#006a61]/10 px-2 py-0.5 text-xs text-[#006a61]"><span className="material-symbols-outlined text-[14px]">arrow_upward</span> {s.change}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#0b1c30]">Revenue Over Time</h3>
                <select className="rounded-md border border-[#c3c6d7]/50 bg-[#e5eeff] px-3 py-1.5 text-xs" value={period} onChange={e => setPeriod(e.target.value)}>
                  <option>Last 6 Months</option>
                  <option>This Year</option>
                  <option>All Time</option>
                </select>
              </div>
              <div className="relative flex h-64 w-full items-end">
                <div className="flex h-full w-12 flex-col justify-between border-r border-[#c3c6d7]/30 pr-2 text-right text-xs text-[#434655]"><span>$3k</span><span>$2k</span><span>$1k</span><span>$0</span></div>
                <div className="relative ml-3 flex-1 border-b border-[#c3c6d7]/30">
                  <svg className="absolute bottom-0 h-[85%] w-full" viewBox="0 0 1000 300" preserveAspectRatio="none">
                    <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" /><stop offset="100%" stopColor="#2563eb" stopOpacity="0" /></linearGradient></defs>
                    <path d="M0,300 L0,220 C100,200 200,280 300,210 C400,140 500,180 600,100 C700,20 800,120 900,40 L1000,10 L1000,300 Z" fill="url(#area)" />
                    <path d="M0,220 C100,200 200,280 300,210 C400,140 500,180 600,100 C700,20 800,120 900,40 L1000,10" fill="none" stroke="#2563eb" strokeWidth="3" />
                  </svg>
                </div>
              </div>
              <div className="ml-12 mt-2 flex justify-between px-4 text-xs text-[#434655]"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
              <div className="flex items-center justify-between border-b border-[#c3c6d7]/30 px-6 py-4">
                <h3 className="text-lg font-semibold text-[#0b1c30]">Top Performing Courses</h3>
                <Link href="/instructor/courses" className="text-sm text-[#004ac6] hover:underline">View All</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead><tr className="bg-[#e5eeff] text-xs font-medium uppercase tracking-wider text-[#434655]"><th className="px-6 py-3">Course Name</th><th className="px-6 py-3">Status</th><th className="px-6 py-3 text-right">Students</th><th className="px-6 py-3 text-right">Revenue</th></tr></thead>
                  <tbody className="divide-y divide-[#c3c6d7]/20">
                    {topCourses.map((c) => (
                      <tr key={c.name} className="transition-colors hover:bg-[#f2f4f6]/50">
                        <td className="flex items-center gap-3 px-6 py-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#d3e4fe] text-[#004ac6]"><span className="material-symbols-outlined">{c.icon}</span></div>
                          <span className="text-sm font-semibold text-[#0b1c30]">{c.name}</span>
                        </td>
                        <td className="px-6 py-4"><span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs ${c.status === "Published" ? "bg-[#006a61]/10 text-[#006a61]" : "bg-[#F59E0B]/10 text-[#F59E0B]"}`}>{c.status}</span></td>
                        <td className="px-6 py-4 text-right font-medium">{c.students ?? "—"}</td>
                        <td className="px-6 py-4 text-right font-bold">{c.revenue ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
              <div className="mb-4 flex items-center justify-between border-b border-[#c3c6d7]/30 pb-3">
                <h3 className="text-lg font-semibold text-[#0b1c30]">Needs Attention</h3>
                <span className="rounded-full bg-[#ba1a1a]/10 px-2 py-0.5 text-xs text-[#ba1a1a]">3 New</span>
              </div>
              <div className="space-y-4">
                {activities.map((a) => (
                  <div key={a.name} className="cursor-pointer rounded-lg border border-transparent p-3 transition-colors hover:border-[#c3c6d7]/30 hover:bg-[#e5eeff]">
                    <div className="mb-1 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3c6d7] text-xs font-bold text-[#434655]">{a.initials}</div>
                        <span className="text-sm font-bold text-[#0b1c30]">{a.name}</span>
                      </div>
                      <span className="text-xs text-[#434655]">{a.time}</span>
                    </div>
                    {a.rating && <div className="mb-1 flex text-[#F59E0B] text-sm">{Array.from({ length: 5 }).map((_, i) => (<span key={i} className="material-symbols-outlined text-sm">{i < a.rating! ? "star" : "star"}</span>))}</div>}
                    {a.tag && <span className="rounded bg-[#cbdbf5] px-1.5 py-0.5 text-[10px] uppercase text-[#434655]">{a.tag}</span>}
                    <p className="mt-1 text-sm text-[#434655] line-clamp-2">{a.text}</p>
                    <button onClick={() => showToast('Chuc nang reply')} className="mt-2 flex items-center gap-1 text-xs font-medium text-[#004ac6] hover:underline">
                      Reply <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-[#c3c6d7]/30 pt-4 text-center">
                <button onClick={() => showToast('Tat ca hoat dong')} className="text-sm text-[#434655] transition-colors hover:text-[#004ac6]">View All Activity</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
