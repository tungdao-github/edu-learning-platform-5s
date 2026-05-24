'use client'
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BookOpen, Clock, GraduationCap, PlayCircle, Trophy, TrendingUp, ChevronRight, BarChart3 } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { useAuth } from "@servicestack/react"
import { courses, formatVnd } from "@/lib/lms-data"

export default function StudentDashboard() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  useEffect(() => { if (mounted && !isAuthenticated) router.replace('/signin?redirect=/student/dashboard') }, [mounted, isAuthenticated, router])

  if (!mounted || !isAuthenticated || !user) {
    return <LmsShell><section className="mx-auto max-w-7xl px-4 py-10 lg:px-8"><div className="text-center py-20 text-[#737686]">Dang tai...</div></section></LmsShell>
  }

  const inProgress = courses.filter(c => (c.progress ?? 0) > 0 && (c.progress ?? 0) < 100)
  const completed = courses.filter(c => (c.progress ?? 0) >= 100)
  const newCourses = courses.filter(c => !c.progress || c.progress === 0)

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Dashboard</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Xin chao, {user.displayName || user.userName || 'Hoc vien'}</h1>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: BookOpen, label: "Khoa hoc dang hoc", value: inProgress.length, color: "text-[#004ac6]", bg: "bg-[#dbe1ff]" },
            { icon: Trophy, label: "Da hoan thanh", value: completed.length, color: "text-[#006a61]", bg: "bg-[#d7f0ed]" },
            { icon: GraduationCap, label: "Khoa hoc moi", value: newCourses.length, color: "text-[#784b00]", bg: "bg-[#fef0d7]" },
            { icon: TrendingUp, label: "Tong tien tiet kiem", value: formatVnd(courses.reduce((s,c) => s + ((c.originalPrice||c.price)-c.price), 0)), color: "text-[#004ac6]", bg: "bg-[#dbe1ff]" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <div className={`inline-flex rounded-lg ${stat.bg} p-3`}><stat.icon className={`h-6 w-6 ${stat.color}`} /></div>
              <div className="mt-4 text-2xl font-bold text-[#0b1c30]">{stat.value}</div>
              <div className="text-sm text-[#57657a]">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#0b1c30]">Dang hoc</h2>
              <Link href="/learn" className="text-sm font-semibold text-[#004ac6] hover:underline">Xem tat ca</Link>
            </div>
            <div className="space-y-3">
              {inProgress.slice(0, 3).map((course) => (
                <Link key={course.slug} href={`/learn`} className="flex items-center gap-4 rounded-lg border border-[#d6dce6] bg-white p-4 hover:shadow-sm transition-shadow">
                  <img src={course.image} alt={course.title} className="h-16 w-24 rounded-md object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[#0b1c30] truncate">{course.title}</div>
                    <div className="mt-1 text-sm text-[#57657a]">{course.instructor}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-2 flex-1 rounded-full bg-[#e0e3e5]"><div className="h-2 rounded-full bg-[#004ac6]" style={{width: `${course.progress}%`}} /></div>
                      <span className="text-xs font-semibold text-[#004ac6]">{course.progress}%</span>
                    </div>
                  </div>
                  <PlayCircle className="h-8 w-8 shrink-0 text-[#004ac6]" />
                </Link>
              ))}
              {inProgress.length === 0 && (
                <div className="rounded-lg border border-[#d6dce6] bg-white p-8 text-center">
                  <BookOpen className="mx-auto h-8 w-8 text-[#737686]" />
                  <p className="mt-3 text-[#57657a]">Ban chua dang ky khoa hoc nao</p>
                  <Link href="/courses" className="mt-3 inline-flex h-10 items-center rounded-md bg-[#004ac6] px-4 text-sm font-semibold text-white hover:bg-[#003ea8]">Kham pha khoa hoc</Link>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <h3 className="font-bold text-[#0b1c30">Hoat dong gan day</h3>
              <div className="mt-4 space-y-3">
                {courses.slice(0, 4).map((c) => (
                  <div key={c.slug} className="flex items-center gap-3 text-sm">
                    <div className={`h-2 w-2 rounded-full ${(c.progress ?? 0) >= 100 ? 'bg-[#006a61]' : 'bg-[#004ac6]'}`} />
                    <span className="flex-1 truncate text-[#434655]">{c.title}</span>
                    <span className="text-[#737686]">{c.progress || 0}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <h3 className="font-bold text-[#0b1c30]">Linh vuc quan tam</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Lap trinh', 'AI & Data', 'Thiet ke', 'Marketing', 'Kinh doanh'].map((tag) => (
                  <Link key={tag} href={`/courses`} className="rounded-md bg-[#f7f9fb] px-3 py-1.5 text-sm text-[#57657a] hover:bg-[#dbe1ff] hover:text-[#004ac6]">{tag}</Link>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <Link href="/courses/compare" className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#0b1c30]">So sanh khoa hoc</h3>
                  <p className="mt-1 text-sm text-[#57657a]">So sanh chi tiet cac khoa hoc</p>
                </div>
                <ChevronRight className="h-5 w-5 text-[#737686]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
