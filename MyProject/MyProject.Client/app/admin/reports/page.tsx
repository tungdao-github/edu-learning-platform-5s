"use client"
import { useEffect, useState } from "react"
import { BarChart3, Download, FileSpreadsheet, TrendingUp, UsersRound } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getAdminReportMetrics } from "@/lib/data-source"

const reports = [
  { label: "Bao cao doanh thu theo thang", desc: "Doanh thu 12 thang gan nhat theo danh muc", icon: TrendingUp },
  { label: "Bao cao hoc vien moi", desc: "So luong dang ky moi theo thang", icon: UsersRound },
  { label: "Bao cao khoa hoc ban chay", desc: "Top 20 khoa hoc co doanh thu cao nhat", icon: BarChart3 },
]

export default function AdminReportsPage() {
  const [metrics, setMetrics] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { getAdminReportMetrics().then(r => { if (r.succeeded) setMetrics(r.response!); setLoading(false) }) }, [])

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div><p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Bao cao</p><h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Bao cao & Thong ke</h1></div>
          <button className="inline-flex h-10 items-center gap-2 rounded-md border border-[#c3c6d7] px-4 text-sm font-semibold text-[#434655]"><Download className="h-4 w-4" /> Xuat tat ca</button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {loading ? Array.from({length:4}).map((_,i) => <div key={i} className="rounded-lg border border-[#d6dce6] bg-white p-5 animate-pulse"><div className="h-4 w-24 bg-[#e0e3e5] rounded" /><div className="mt-2 h-8 w-28 bg-[#e0e3e5] rounded" /></div>) : metrics.map(m => (
            <div key={m.label} className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <div className="text-sm text-[#57657a]">{m.label}</div>
              <div className="mt-2 text-3xl font-bold text-[#0b1c30]">{m.value}</div>
              <div className="mt-1 text-xs text-[#006a61]">{m.delta}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {reports.map(r => (
            <div key={r.label} className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#dbe1ff]"><r.icon className="h-6 w-6 text-[#004ac6]" /></div>
                <div><h3 className="font-bold text-[#0b1c30]">{r.label}</h3><p className="text-sm text-[#57657a]">{r.desc}</p></div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex items-center gap-1 rounded-md bg-[#004ac6] px-3 py-1.5 text-xs font-semibold text-white"><FileSpreadsheet className="h-3 w-3" /> Xuat Excel</button>
                <button className="flex items-center gap-1 rounded-md border border-[#c3c6d7] px-3 py-1.5 text-xs font-semibold text-[#434655]"><Download className="h-3 w-3" /> Xuat PDF</button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-[#d6dce6] bg-white p-6">
          <h2 className="text-lg font-bold text-[#0b1c30]">Bieu do doanh thu</h2>
          <div className="mt-4 flex items-end gap-3" style={{ height: 160 }}>
            {[40, 55, 48, 72, 68, 90, 85, 95, 78, 88, 92, 100].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full rounded-t bg-[#004ac6] transition-all hover:bg-[#2563eb]" style={{ height: `${h}%` }} />
                <span className="text-xs text-[#737686]">T{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
