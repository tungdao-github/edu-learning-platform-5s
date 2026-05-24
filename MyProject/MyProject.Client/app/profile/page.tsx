'use client'
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BookOpen, ChevronRight, Clock, Heart, Mail, MapPin, Phone, Settings, ShoppingBag, UserRound } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { courses, formatVnd } from "@/lib/lms-data"
import { useAuth } from "@servicestack/react"

export default function ProfilePage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  useEffect(() => { if (mounted && !isAuthenticated) router.replace('/signin?redirect=/profile') }, [mounted, isAuthenticated, router])

  if (!mounted || !isAuthenticated || !user) {
    return <LmsShell><section className="mx-auto max-w-7xl px-4 py-10 lg:px-8"><div className="text-center py-20 text-[#737686]">Dang tai...</div></section></LmsShell>
  }

  const displayName = (user.displayName || user.userName || 'User').toString()
  const email = ((user as any).email || user.userName || '').toString()
  const initial = displayName.charAt(0).toUpperCase()
  const completedCourses = courses.filter(c => (c.progress ?? 0) >= 100)
  const inProgressCourses = courses.filter(c => (c.progress ?? 0) > 0 && (c.progress ?? 0) < 100)

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-6">
            <div className="rounded-lg border border-[#d6dce6] bg-white p-6 text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#dbe1ff] text-3xl font-bold text-[#003ea8]">
                {initial}
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#0b1c30]">{displayName}</h2>
              <p className="text-sm text-[#57657a]">{email}</p>
              <div className="mt-4 inline-flex rounded-full bg-[#dbe1ff] px-3 py-1 text-xs font-bold text-[#003ea8]">{((user as any).roles as string[])?.[0] || 'Hoc vien'}</div>
            </div>
            <nav className="space-y-1 rounded-lg border border-[#d6dce6] bg-white p-2">
              {[
                { icon: UserRound, label: "Thong tin ca nhan", href: "/profile" },
                { icon: ShoppingBag, label: "Don hang", href: "/orders" },
                { icon: Heart, label: "Khoa hoc yeu thich", href: "/wishlist" },
                { icon: BookOpen, label: "Khoa hoc cua toi", href: "/learn" },
                { icon: Settings, label: "Cai dat", href: "#" },
              ].map((item) => (
                <Link key={item.label} href={item.href} className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#434655] hover:bg-[#f2f4f6] hover:text-[#004ac6]">
                  <span className="flex items-center gap-3">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              ))}
            </nav>
          </aside>

          <div className="space-y-8">
            <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <h2 className="text-xl font-bold text-[#0b1c30]">Thong tin ca nhan</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="flex items-center gap-3 rounded-md bg-[#f7f9fb] px-4 py-3">
                  <UserRound className="h-5 w-5 text-[#004ac6]" />
                  <div><div className="text-sm text-[#57657a]">Ho ten</div><div className="font-semibold">{displayName}</div></div>
                </div>
                <div className="flex items-center gap-3 rounded-md bg-[#f7f9fb] px-4 py-3">
                  <Mail className="h-5 w-5 text-[#004ac6]" />
                  <div><div className="text-sm text-[#57657a]">Email</div><div className="font-semibold">{email}</div></div>
                </div>
                <div className="flex items-center gap-3 rounded-md bg-[#f7f9fb] px-4 py-3">
                  <Phone className="h-5 w-5 text-[#004ac6]" />
                  <div><div className="text-sm text-[#57657a]">So dien thoai</div><div className="font-semibold">+84 123 456 789</div></div>
                </div>
                <div className="flex items-center gap-3 rounded-md bg-[#f7f9fb] px-4 py-3">
                  <MapPin className="h-5 w-5 text-[#004ac6]" />
                  <div><div className="text-sm text-[#57657a]">Dia chi</div><div className="font-semibold">Ha Noi, Viet Nam</div></div>
                </div>
              </div>
              <div className="mt-6">
                <Link href="/change-password" className="inline-flex h-10 items-center rounded-md bg-[#004ac6] px-5 text-sm font-semibold text-white hover:bg-[#003ea8]">
                  Doi mat khau
                </Link>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-[#0b1c30]">Thong ke</h3>
                  <BookOpen className="h-5 w-5 text-[#004ac6]" />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-md bg-[#f7f9fb] p-3 text-center">
                    <div className="text-2xl font-bold text-[#004ac6]">{courses.length}</div>
                    <div className="text-xs text-[#57657a]">Khoa hoc</div>
                  </div>
                  <div className="rounded-md bg-[#f7f9fb] p-3 text-center">
                    <div className="text-2xl font-bold text-[#006a61]">{completedCourses.length}</div>
                    <div className="text-xs text-[#57657a]">Da hoan thanh</div>
                  </div>
                  <div className="rounded-md bg-[#f7f9fb] p-3 text-center">
                    <div className="text-2xl font-bold text-[#784b00]">{inProgressCourses.length}</div>
                    <div className="text-xs text-[#57657a]">Dang hoc</div>
                  </div>
                  <div className="rounded-md bg-[#f7f9fb] p-3 text-center">
                    <div className="text-2xl font-bold text-[#004ac6]">0</div>
                    <div className="text-xs text-[#57657a]">Chung chi</div>
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-[#0b1c30]">Hoat dong gan day</h3>
                  <Clock className="h-5 w-5 text-[#004ac6]" />
                </div>
                <div className="mt-5 space-y-3">
                  {courses.slice(0, 3).map((c) => (
                    <div key={c.slug} className="flex items-center gap-3 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#004ac6]" />
                      <span className="flex-1 truncate text-[#434655]">{c.title}</span>
                      <span className="text-[#737686]">{c.progress}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
