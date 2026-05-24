"use client"

import { useEffect, useState } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getAdminEnrollmentData } from "@/lib/data-source"

export default function EnrollmentReportsPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { getAdminEnrollmentData().then(r => { if (r.succeeded) setData(r.response); setLoading(false) }) }, [])

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Enrollment Reports</h1>
            <p className="text-sm text-[#434655]">Comprehensive overview of academic enrollment metrics</p>
          </div>
          <div className="flex gap-3">
            <select className="rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm"><option>Last 12 Months</option><option>Last 30 Days</option><option>All Time</option></select>
            <select className="rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm"><option>All Departments</option><option>Computer Science</option><option>Business</option></select>
            <button className="rounded-lg bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003ea8]">Export Report</button>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-4 gap-4">
          {loading ? Array.from({length:4}).map((_,i) => <div key={i} className="rounded-xl border border-[#c3c6d7]/30 bg-white p-5 animate-pulse"><div className="h-4 w-24 bg-[#e0e3e5] rounded" /><div className="mt-1 h-8 w-20 bg-[#e0e3e5] rounded" /></div>) : data?.kpis?.map((k: any) => (
            <div key={k.label} className="rounded-xl border border-[#c3c6d7]/30 bg-white p-5">
              <p className="text-xs text-[#434655]">{k.label}</p>
              <p className="mt-1 text-2xl font-bold text-[#004ac6]">{k.value}</p>
              {k.delta && <p className="mt-1 text-xs text-[#006a61]">{k.delta}</p>}
            </div>
          ))}
        </div>

        <div className="mb-6 rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
          <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Enrollment Growth Trends</h3>
          <div className="relative flex h-64 w-full items-end">
            <div className="flex h-full w-12 flex-col justify-between pr-2 text-right text-xs text-[#434655]"><span>2.5k</span><span>2k</span><span>1.5k</span><span>1k</span><span>500</span><span>0</span></div>
            <div className="relative ml-3 flex-1 border-b border-[#c3c6d7]/30">
              <svg className="absolute bottom-0 h-[80%] w-full" viewBox="0 0 1000 300" preserveAspectRatio="none">
                <defs><linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#004ac6" stopOpacity="0.3" /><stop offset="100%" stopColor="#004ac6" stopOpacity="0" /></linearGradient></defs>
                <path d="M0,300 L0,250 C100,240 200,260 300,220 C400,180 500,200 600,150 C700,100 800,120 900,80 L1000,50 L1000,300 Z" fill="url(#enrollGrad)" />
                <path d="M0,250 C100,240 200,260 300,220 C400,180 500,200 600,150 C700,100 800,120 900,80 L1000,50" fill="none" stroke="#004ac6" strokeWidth="3" />
              </svg>
            </div>
          </div>
          <div className="ml-12 mt-2 flex justify-between px-4 text-xs text-[#434655]"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white">
          <div className="border-b border-[#c3c6d7]/30 px-6 py-4">
            <h3 className="text-lg font-bold text-[#0b1c30]">Recent Enrollment Activity</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#e5eeff] text-xs font-medium uppercase text-[#434655]">
                  <th className="px-6 py-3">Student</th>
                  <th className="px-6 py-3">Course</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Department</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c3c6d7]/20">
                {data?.activities?.map((a: any) => (
                  <tr key={a.name} className="transition-colors hover:bg-[#f2f4f6]">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#004ac6] text-xs font-bold text-white">{a.initials}</div>
                        <span className="font-medium text-[#0b1c30]">{a.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#434655]">{a.course}</td>
                    <td className="px-6 py-4 text-xs text-[#434655]">{a.date}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded px-2 py-0.5 text-xs font-medium ${a.status === "Paid" ? "bg-[#006a61]/10 text-[#006a61]" : "bg-[#004ac6]/10 text-[#004ac6]"}`}>{a.status}</span>
                    </td>
                    <td className="px-6 py-4 text-[#434655]">{a.dept}</td>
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
