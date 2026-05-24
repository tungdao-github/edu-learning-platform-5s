"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { CalendarDays, Eye, Pencil, PlusCircle, Search, Trash2, UserRound } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getBlogPostList, deleteBlogPost } from "@/lib/data-source"

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("Tat ca")
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getBlogPostList()
      if (r.succeeded) setPosts(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  const handleDelete = async (id: number) => {
    const r = await deleteBlogPost(id)
    if (r.succeeded) {
      setPosts(prev => prev.filter(p => p.id !== id))
      showToast('Da xoa bai viet')
    }
  }

  const filtered = posts.filter(p => {
    if (search && !p.title?.toLowerCase().includes(search.toLowerCase())) return false
    if (statusFilter === "Da dang" && p.status !== "published") return false
    if (statusFilter === "Ban thao" && p.status !== "draft") return false
    return true
  })

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Blog</p><h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Quan ly bai viet</h1></div>
          <Link href="/blog" className="inline-flex h-10 items-center gap-2 rounded-md bg-[#004ac6] px-4 text-sm font-semibold text-white"><PlusCircle className="h-4 w-4" /> Viet bai moi</Link>
        </div>
        <div className="mb-6 flex gap-3">
          <div className="flex flex-1 items-center rounded-md border border-[#c3c6d7] bg-white px-3">
            <Search className="mr-2 h-4 w-4 text-[#737686]" /><input className="h-10 flex-1 border-0 bg-transparent text-sm focus:ring-0" placeholder="Tim bai viet..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="rounded-md border border-[#c3c6d7] bg-white px-3 text-sm" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option>Tat ca</option><option>Da dang</option><option>Ban thao</option></select>
        </div>
        <div className="overflow-hidden rounded-lg border border-[#d6dce6] bg-white">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[#e0e3e5] bg-[#f7f9fb] text-left text-[#57657a]">
              <th className="px-5 py-3 font-semibold">Tieu de</th><th className="px-5 py-3 font-semibold">Tac gia</th><th className="px-5 py-3 font-semibold">Ngay</th><th className="px-5 py-3 font-semibold">Trang thai</th><th className="px-5 py-3 font-semibold">Hanh dong</th>
            </tr></thead>
            <tbody className="divide-y divide-[#e0e3e5]">
              {loading ? (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-[#57657a]">Dang tai...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-[#57657a]">Khong co bai viet</td></tr>
              ) : filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#f7f9fb]">
                  <td className="px-5 py-4 font-semibold text-[#0b1c30]">{p.title}</td>
                  <td className="px-5 py-4"><span className="flex items-center gap-2 text-[#57657a]"><UserRound className="h-3 w-3" />{p.author}</span></td>
                  <td className="px-5 py-4"><span className="flex items-center gap-1 text-[#57657a]"><CalendarDays className="h-3 w-3" />{p.createdDate}</span></td>
                  <td className="px-5 py-4"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.status === "published" ? "bg-[#86f2e4] text-[#006a61]" : "bg-[#ffddb8] text-[#784b00]"}`}>{p.status === "published" ? "Da dang" : "Ban thao"}</span></td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <button className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Eye className="h-4 w-4" /></button>
                      <button className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Pencil className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(p.id)} className="rounded p-1.5 text-[#ba1a1a] hover:bg-[#ffdad6]"><Trash2 className="h-4 w-4" /></button>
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
