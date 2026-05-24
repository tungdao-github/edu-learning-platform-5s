"use client"

import { useState, useEffect } from "react"
import { Pencil, PlusCircle, Search, Trash2 } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getAdminCategories, deleteAdminCategory } from "@/lib/data-source"

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => { getAdminCategories().then(r => { if (r.succeeded) setCategories(r.response!); setLoading(false) }) }, [])

  const filtered = categories.filter((c: any) => c.name.toLowerCase().includes(search.toLowerCase()))

  const handleDelete = async (name: string) => {
    const r = await deleteAdminCategory(name)
    if (r.succeeded) { setCategories(p => p.filter((c: any) => c.name !== name)); setToast('Da xoa danh muc'); setTimeout(() => setToast(null), 3000) }
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Danh muc</p>
            <h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Quan ly danh muc</h1>
          {toast && <div className="mt-2 rounded-lg bg-[#86f2e4] px-4 py-2 text-sm font-semibold text-[#006a61]">{toast}</div>}
          </div>
          <button className="inline-flex h-10 items-center gap-2 rounded-md bg-[#004ac6] px-4 text-sm font-semibold text-white">
            <PlusCircle className="h-4 w-4" /> Them danh muc
          </button>
        </div>

        <div className="mb-6 flex gap-3">
          <div className="flex flex-1 items-center rounded-md border border-[#c3c6d7] bg-white px-3">
            <Search className="mr-2 h-4 w-4 text-[#737686]" />
            <input className="h-10 flex-1 border-0 bg-transparent text-sm focus:ring-0" placeholder="Tim danh muc..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        {loading ? <div className="text-center py-12 text-sm text-[#737686]">Dang tai...</div> : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((c: any) => (
            <div key={c.name} className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#0b1c30]">{c.name}</h2>
                  <span className="text-xs text-[#737686]">{c.courseCount} khoa hoc</span>
                </div>
                <div className="flex gap-1">
                  <button className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => handleDelete(c.name)} className="rounded p-1.5 text-[#ba1a1a] hover:bg-[#ffdad6]"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              {c.subcategories && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.subcategories.map((sub: string) => (
                    <span key={sub} className="rounded-md bg-[#f7f9fb] px-2 py-1 text-xs text-[#57657a]">{sub}</span>
                  ))}
                  <button className="rounded-md border border-dashed border-[#c3c6d7] px-2 py-1 text-xs text-[#004ac6]">+ Them</button>
                </div>
              )}
            </div>
          ))}
        </div>
        )}
      </section>
    </LmsShell>
  )
}
