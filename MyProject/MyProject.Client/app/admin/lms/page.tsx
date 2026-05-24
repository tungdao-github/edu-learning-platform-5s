"use client"
import { useEffect, useState } from "react"
import { AlertTriangle, BarChart3, BookOpen, ClipboardCheck, ShieldCheck, UsersRound } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getAdminLmsMetrics } from "@/lib/data-source"

const adminModules = [
  { title: "Quan ly nguoi dung", text: "Student, Instructor, Admin, ban/unban, reset password.", icon: UsersRound },
  { title: "Duyet khoa hoc", text: "Approve, reject, unpublish va ghi ly do kiem duyet.", icon: ClipboardCheck },
  { title: "Bao cao doanh thu", text: "Theo ngay, thang, danh muc, giang vien va payment provider.", icon: BarChart3 },
  { title: "Bao mat & audit", text: "2FA, request logs, admin activity logs va OpenAPI.", icon: ShieldCheck },
]

export default function AdminLmsPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { getAdminLmsMetrics().then(r => { if (r.succeeded) setData(r.response); setLoading(false) }) }, [])

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin Panel</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Tong quan he thong LMS</h1>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {loading ? Array.from({length:4}).map((_,i) => <div key={i} className="rounded-lg border border-[#d6dce6] bg-white p-5 animate-pulse"><div className="h-4 w-24 bg-[#e0e3e5] rounded" /><div className="mt-2 h-8 w-32 bg-[#e0e3e5] rounded" /><div className="mt-2 h-4 w-16 bg-[#e0e3e5] rounded" /></div>) : data?.metrics?.map((metric: any) => (
            <div key={metric.label} className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <div className="text-sm text-[#57657a]">{metric.label}</div>
              <div className="mt-2 text-3xl font-bold text-[#0b1c30]">{metric.value}</div>
              <div className="mt-2 text-sm font-semibold text-[#006a61]">{metric.delta}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_.9fr]">
          <div className="rounded-lg border border-[#d6dce6] bg-white">
            <div className="border-b border-[#e0e3e5] p-5">
              <h2 className="text-xl font-bold text-[#0b1c30]">Khoa hoc can theo doi</h2>
            </div>
            <div className="divide-y divide-[#e0e3e5]">
              {data?.monitoredCourses?.map((course: any) => (
                <div key={course.title} className="flex items-center justify-between gap-4 p-5">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-[#004ac6]" />
                    <div>
                      <div className="font-bold text-[#0b1c30]">{course.title}</div>
                      <div className="text-sm text-[#57657a]">{course.instructor} · {course.category}</div>
                    </div>
                  </div>
                  <span className="rounded bg-[#dbe1ff] px-2 py-1 text-xs font-bold text-[#003ea8]">{course.status}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            {adminModules.map((module) => (
              <div key={module.title} className="rounded-lg border border-[#d6dce6] bg-white p-5">
                <module.icon className="h-6 w-6 text-[#004ac6]" />
                <h3 className="mt-3 font-bold text-[#0b1c30]">{module.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#57657a]">{module.text}</p>
              </div>
            ))}
            <div className="flex gap-3 rounded-lg border border-[#ffb95f] bg-[#fff7ed] p-5 text-sm text-[#653e00]">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              Trang nay la dashboard LMS rieng; admin-ui mac dinh cua ServiceStack van giu nguyen tai /admin-ui.
            </div>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
