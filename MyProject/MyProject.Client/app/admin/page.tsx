"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import {
  BarChart3,
  BookOpen,
  FileSpreadsheet,
  Globe,
  Layers,
  Percent,
  ScrollText,
  Settings,
  ShoppingBag,
  Star,
  TrendingUp,
  Truck,
  UsersRound,
  Wallet,
  Newspaper,
} from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getAdminDashboard } from "@/lib/data-source"
import type { AdminDashboardData } from "@/lib/data-source"

const adminNav = [
  { icon: BookOpen, label: "Khoa hoc", href: "/admin/courses", count: "6" },
  { icon: UsersRound, label: "Nguoi dung", href: "/admin/users", count: "1,284" },
  { icon: ShoppingBag, label: "Don hang", href: "/admin/orders", count: "892" },
  { icon: Layers, label: "Danh muc", href: "/admin/categories", count: "6" },
  { icon: Percent, label: "Ma giam gia", href: "/admin/coupons", count: "4" },
  { icon: Star, label: "Danh gia", href: "/admin/reviews", count: "128" },
  { icon: Newspaper, label: "Bai viet", href: "/admin/blog", count: "3" },
  { icon: BarChart3, label: "Bao cao", href: "/admin/reports" },
  { icon: Settings, label: "Cau hinh", href: "/admin/config" },
  { icon: ScrollText, label: "Nhat ky", href: "/admin/audit-log" },
  { icon: Truck, label: "Van chuyen", href: "/admin/shipping" },
  { icon: Wallet, label: "Thanh toan", href: "/admin/payments" },
  { icon: Globe, label: "SEO", href: "/admin/seo" },
  { icon: FileSpreadsheet, label: "Import/Export", href: "/admin/import" },
]

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null)
  useEffect(() => { getAdminDashboard().then(r => { if (r.succeeded && r.response) setDashboard(r.response) }) }, [])
  const adminMetrics = [
    { label: "Hoc vien", value: dashboard?.totalStudents.toLocaleString("vi-VN") ?? "0", delta: "+12.4%" },
    { label: "Giang vien", value: dashboard?.totalInstructors.toString() ?? "0", delta: "+6.1%" },
    { label: "Doanh thu thang", value: dashboard ? `${(dashboard.revenueThisMonth / 1000000).toFixed(0)} tr` : "0", delta: "+18.7%" },
    { label: "Khoa hoc cho duyet", value: dashboard?.pendingCourses.toString() ?? "0", delta: "Can xu ly" },
  ]

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin</p>
        <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Dashboard tong quan</h1>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {adminMetrics.map((m) => (
            <div key={m.label} className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#57657a]">{m.label}</span>
                <TrendingUp className="h-4 w-4 text-[#006a61]" />
              </div>
              <div className="mt-2 text-3xl font-bold text-[#0b1c30]">{m.value}</div>
              <div className="mt-1 text-xs text-[#006a61]">{m.delta}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="mb-5 text-xl font-bold text-[#0b1c30]">Quan ly nhanh</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {adminNav.map((item) => (
                <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-lg border border-[#d6dce6] p-4 transition-colors hover:bg-[#f7f9fb] hover:border-[#004ac6]">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#dbe1ff]">
                    <item.icon className="h-5 w-5 text-[#004ac6]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0b1c30]">{item.label}</div>
                    {item.count && <div className="text-xs text-[#57657a]">{item.count} muc</div>}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <h2 className="text-lg font-bold text-[#0b1c30]">Doanh thu</h2>
              <div className="mt-4 text-3xl font-bold text-[#004ac6]">1.8 ty</div>
              <p className="text-xs text-[#006a61]">+18.7% so voi thang truoc</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-[#57657a]">
                <BarChart3 className="h-4 w-4" />
                <span>Hoa don trong thang: <strong className="text-[#0b1c30]">142</strong></span>
              </div>
            </div>
            <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <h2 className="text-lg font-bold text-[#0b1c30]">He thong</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#57657a]">Trang thai</span>
                  <span className="rounded bg-[#86f2e4] px-2 py-0.5 text-xs font-bold text-[#006a61]">Hoat dong</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#57657a]">Khoa hoc cho duyet</span>
                  <span className="font-bold">24</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
