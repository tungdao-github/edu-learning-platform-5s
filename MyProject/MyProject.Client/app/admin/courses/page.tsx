"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { CheckCircle2, Clock, Eye, Pencil, PlusCircle, Search, Trash2, XCircle } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { formatVnd } from "@/lib/lms-data"
import { getAdminCourseList, deleteAdminCourse } from "@/lib/data-source"

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    "Published": "bg-[#86f2e4] text-[#006a61]",
    "Pending Review": "bg-[#ffddb8] text-[#784b00]",
    "Draft": "bg-[#dbe1ff] text-[#003ea8]",
  }
  return map[status] || "bg-[#e0e3e5] text-[#434655]"
}

export default function AdminCoursesPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("Tat ca trang thai")
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null)

  const showToast = (msg: string, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => { getAdminCourseList().then(r => { if (r.succeeded) setCourses(r.response!); setLoading(false) }) }, [])

  const filtered = courses.filter(c => {
    if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false
    if (statusFilter !== "Tat ca trang thai" && c.status !== statusFilter) return false
    return true
  })

  const handleDelete = async (slug: string) => {
    const r = await deleteAdminCourse(parseInt(slug) || 0)
    if (r.succeeded) showToast('Da xoa khoa hoc')
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        {toast && <div className={`mb-4 rounded-lg px-4 py-3 text-sm font-semibold ${toast.type === 'success' ? 'bg-[#86f2e4] text-[#006a61]' : 'bg-[#ffdad6] text-[#ba1a1a]'}`}>{toast.msg}</div>}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Khoa hoc</p>
            <h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Quan ly khoa hoc</h1>
          </div>
          <Link href="/admin/courses/new" className="inline-flex h-10 items-center gap-2 rounded-md bg-[#004ac6] px-4 text-sm font-semibold text-white">
            <PlusCircle className="h-4 w-4" /> Them khoa hoc
          </Link>
        </div>

        <div className="mb-6 flex gap-3">
          <div className="flex flex-1 items-center rounded-md border border-[#c3c6d7] bg-white px-3">
            <Search className="mr-2 h-4 w-4 text-[#737686]" />
            <input className="h-10 flex-1 border-0 bg-transparent text-sm focus:ring-0" placeholder="Tim kiem khoa hoc..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="rounded-md border border-[#c3c6d7] bg-white px-3 text-sm" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option>Tat ca trang thai</option>
            <option>Published</option>
            <option>Pending Review</option>
            <option>Draft</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#d6dce6] bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0e3e5] bg-[#f7f9fb] text-left text-[#57657a]">
                <th className="px-5 py-3 font-semibold">Khoa hoc</th>
                <th className="px-5 py-3 font-semibold">Giang vien</th>
                <th className="px-5 py-3 font-semibold">Gia</th>
                <th className="px-5 py-3 font-semibold">Trang thai</th>
                <th className="px-5 py-3 font-semibold">Hoc vien</th>
                <th className="px-5 py-3 font-semibold">Hanh dong</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e0e3e5]">
              {filtered.map((c) => (
                <tr key={c.slug} className="hover:bg-[#f7f9fb]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img className="h-10 w-14 rounded object-cover" src={c.image} alt={c.title} />
                      <div>
                        <div className="font-semibold text-[#0b1c30]">{c.title}</div>
                        <div className="text-xs text-[#737686]">{c.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-[#57657a]">{c.instructor}</td>
                  <td className="px-5 py-4 font-semibold">{formatVnd(c.price)}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${statusBadge(c.status)}`}>
                      {c.status === "Published" ? <CheckCircle2 className="h-3 w-3" /> : c.status === "Pending Review" ? <Clock className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {c.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[#57657a]">{c.students.toLocaleString("vi-VN")}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <Link href={`/courses/${c.slug}`} className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Eye className="h-4 w-4" /></Link>
                      <Link href={`/admin/courses/${c.slug}/edit`} className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Pencil className="h-4 w-4" /></Link>
                      <button onClick={() => handleDelete(c.slug)} className="rounded p-1.5 text-[#ba1a1a] hover:bg-[#ffdad6]"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </LmsShell>
  )
}
