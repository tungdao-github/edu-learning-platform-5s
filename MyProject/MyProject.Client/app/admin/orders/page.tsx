"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Download, Eye, Search } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { formatVnd } from "@/lib/lms-data"
import { getAdminOrders } from "@/lib/data-source"

const statusColor = (status: string) => {
  switch (status) {
    case "Hoan thanh": return "bg-[#86f2e4] text-[#006a61]"
    case "Cho xu ly": return "bg-[#ffddb8] text-[#784b00]"
    case "That bai": return "bg-[#ffdad6] text-[#ba1a1a]"
    default: return "bg-[#e0e3e5] text-[#434655]"
  }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("Tat ca trang thai")
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => { getAdminOrders().then(r => { if (r.succeeded) setOrders(r.response!); setLoading(false) }) }, [])

  const filtered = orders.filter(o => {
    if (search && !o.id.toLowerCase().includes(search.toLowerCase()) && !o.customer.toLowerCase().includes(search.toLowerCase())) return false
    if (statusFilter !== "Tat ca trang thai" && o.status !== statusFilter) return false
    return true
  })

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Don hang</p>
          <h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Quan ly don hang</h1>
        </div>

        <div className="mb-6 flex gap-3">
          <div className="flex flex-1 items-center rounded-md border border-[#c3c6d7] bg-white px-3">
            <Search className="mr-2 h-4 w-4 text-[#737686]" />
            <input className="h-10 flex-1 border-0 bg-transparent text-sm focus:ring-0" placeholder="Tim ma don hang, khach hang..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="rounded-md border border-[#c3c6d7] bg-white px-3 text-sm" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option>Tat ca trang thai</option>
            <option>Hoan thanh</option>
            <option>Cho xu ly</option>
            <option>That bai</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#d6dce6] bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0e3e5] bg-[#f7f9fb] text-left text-[#57657a]">
                <th className="px-5 py-3 font-semibold">Ma DH</th>
                <th className="px-5 py-3 font-semibold">Khach hang</th>
                <th className="px-5 py-3 font-semibold">Khoa hoc</th>
                <th className="px-5 py-3 font-semibold">So tien</th>
                <th className="px-5 py-3 font-semibold">Ngay</th>
                <th className="px-5 py-3 font-semibold">Phuong thuc</th>
                <th className="px-5 py-3 font-semibold">Trang thai</th>
                <th className="px-5 py-3 font-semibold">Hanh dong</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e0e3e5]">
              {loading ? <tr><td colSpan={8} className="px-5 py-12 text-center text-sm text-[#737686]">Dang tai...</td></tr> : filtered.map((o) => (
                <tr key={o.id} className="hover:bg-[#f7f9fb]">
                  <td className="px-5 py-4 font-semibold text-[#004ac6]">{o.id}</td>
                  <td className="px-5 py-4 text-[#0b1c30]">{o.customer}</td>
                  <td className="px-5 py-4 text-[#57657a]">{o.courseTitle}</td>
                  <td className="px-5 py-4 font-semibold">{formatVnd(o.amount)}</td>
                  <td className="px-5 py-4 text-[#57657a]">{o.date}</td>
                  <td className="px-5 py-4 text-[#57657a]">{o.method}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${statusColor(o.status)}`}>{o.status}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <Link href={`/admin/orders/${o.id}`} className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Eye className="h-4 w-4" /></Link>
                      <button onClick={() => { setToast(`Dang tai hoa don ${o.id}...`); setTimeout(() => setToast(null), 3000) }} className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Download className="h-4 w-4" /></button>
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
