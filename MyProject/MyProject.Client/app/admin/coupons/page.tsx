"use client"

import { useState, useEffect } from "react"
import { CircleCheck, Pencil, PlusCircle, Search, Trash2, XCircle } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { formatVnd } from "@/lib/lms-data"
import { getAdminCoupons, deleteCoupon } from "@/lib/data-source"

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => { getAdminCoupons().then(r => { if (r.succeeded) setCoupons(r.response!); setLoading(false) }) }, [])

  const filtered = coupons.filter(c => !search || c.code.toLowerCase().includes(search.toLowerCase()))

  const handleDelete = async (code: string) => {
    const r = await deleteCoupon(parseInt(code) || 0)
    if (r.succeeded) {
      setCoupons(prev => prev.filter(c => c.code !== code))
      setToast('Da xoa coupon')
      setTimeout(() => setToast(null), 3000)
    }
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Ma giam gia</p>
            <h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Quan ly ma giam gia</h1>
          </div>
          <button onClick={() => setToast('Tinh nang dang phat trien')} className="inline-flex h-10 items-center gap-2 rounded-md bg-[#004ac6] px-4 text-sm font-semibold text-white">
            <PlusCircle className="h-4 w-4" /> Them coupon
          </button>
        </div>

        <div className="mb-6 flex gap-3">
          <div className="flex flex-1 items-center rounded-md border border-[#c3c6d7] bg-white px-3">
            <Search className="mr-2 h-4 w-4 text-[#737686]" />
            <input className="h-10 flex-1 border-0 bg-transparent text-sm focus:ring-0" placeholder="Tim ma giam gia..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#d6dce6] bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0e3e5] bg-[#f7f9fb] text-left text-[#57657a]">
                <th className="px-5 py-3 font-semibold">Ma</th>
                <th className="px-5 py-3 font-semibold">Loai</th>
                <th className="px-5 py-3 font-semibold">Gia tri</th>
                <th className="px-5 py-3 font-semibold">Don toi thieu</th>
                <th className="px-5 py-3 font-semibold">Da dung</th>
                <th className="px-5 py-3 font-semibold">Han su dung</th>
                <th className="px-5 py-3 font-semibold">Trang thai</th>
                <th className="px-5 py-3 font-semibold">Hanh dong</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e0e3e5]">
              {loading ? <tr><td colSpan={8} className="px-5 py-12 text-center text-sm text-[#737686]">Dang tai...</td></tr> : filtered.map((c) => (
                <tr key={c.code} className="hover:bg-[#f7f9fb]">
                  <td className="px-5 py-4 font-bold text-[#004ac6]">{c.code}</td>
                  <td className="px-5 py-4 text-[#57657a]">{c.type}</td>
                  <td className="px-5 py-4 font-semibold">{c.value}</td>
                  <td className="px-5 py-4 text-[#57657a]">{c.minOrder ? formatVnd(c.minOrder) : "Khong"}</td>
                  <td className="px-5 py-4 text-[#57657a]">{c.usage}/{c.maxUsage}</td>
                  <td className="px-5 py-4 text-[#57657a]">{c.expiry}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${c.status === "Hoat dong" ? "bg-[#86f2e4] text-[#006a61]" : "bg-[#ffdad6] text-[#ba1a1a]"}`}>
                      {c.status === "Hoat dong" ? <CircleCheck className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {c.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <button onClick={() => setToast('Tinh nang dang phat trien')} className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Pencil className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(c.code)} className="rounded p-1.5 text-[#ba1a1a] hover:bg-[#ffdad6]"><Trash2 className="h-4 w-4" /></button>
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
