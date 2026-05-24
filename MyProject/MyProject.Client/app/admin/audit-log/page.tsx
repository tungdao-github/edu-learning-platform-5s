"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getAuditLog } from "@/lib/data-source"

interface AuditEntry {
  timestamp: string
  user: string
  action: string
  target: string
  entityId: string
  detail: string
  ip: string
}

type DateFilter = "Today" | "This Week" | "This Month" | "All"

const actionTypes = ["All", "Create", "Update", "Delete", "Login", "Logout", "Process", "Redeem"]
const dateFilters: DateFilter[] = ["Today", "This Week", "This Month", "All"]

const actionColor: Record<string, string> = {
  Create: "text-[#006a61] bg-[#006a61]/10",
  Update: "text-[#004ac6] bg-[#004ac6]/10",
  Delete: "text-[#ba1a1a] bg-[#ba1a1a]/10",
  Login: "text-[#006a61] bg-[#006a61]/10",
  Logout: "text-[#737686] bg-[#737686]/10",
  Process: "text-[#784b00] bg-[#784b00]/10",
  Redeem: "text-[#996100] bg-[#996100]/10",
}

const ITEMS_PER_PAGE = 8

export default function AuditLogPage() {
  const [dateFilter, setDateFilter] = useState<DateFilter>("All")
  const [actionFilter, setActionFilter] = useState("All")
  const [userFilter, setUserFilter] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [entries, setEntries] = useState<AuditEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getAuditLog()
      if (r.succeeded) setEntries(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  const filtered = entries.filter((e) => {
    if (actionFilter !== "All" && e.action !== actionFilter) return false
    if (userFilter && !e.user.toLowerCase().includes(userFilter.toLowerCase())) return false
    if (search && !e.detail.toLowerCase().includes(search.toLowerCase()) && !e.entityId.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Audit Log</p>
          <h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">System Activity Log</h1>
          <p className="mt-1 text-[#434655]">Track all actions performed across the platform.</p>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          {dateFilters.map((d) => (
            <button key={d} onClick={() => { setDateFilter(d); setPage(1) }} className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${dateFilter === d ? "bg-[#004ac6] text-white" : "bg-[#e6e8ea] text-[#434655] hover:bg-[#dbe1ff]"}`}>
              {d}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-3">
            <div className="flex items-center rounded-md border border-[#c3c6d7] bg-white px-3">
              <span className="material-symbols-outlined text-[16px] text-[#737686]">search</span>
              <input className="h-9 w-48 border-0 bg-transparent text-sm focus:ring-0" placeholder="Search actions..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} />
            </div>
            <select className="rounded-md border border-[#c3c6d7] bg-white px-3 py-2 text-sm" value={actionFilter} onChange={(e) => { setActionFilter(e.target.value); setPage(1) }}>
              {actionTypes.map((a) => (<option key={a} value={a}>{a === "All" ? "All Actions" : a}</option>))}
            </select>
            <div className="flex items-center rounded-md border border-[#c3c6d7] bg-white px-3">
              <span className="material-symbols-outlined text-[16px] text-[#737686]">person</span>
              <input className="h-9 w-44 border-0 bg-transparent text-sm focus:ring-0" placeholder="Filter by user..." value={userFilter} onChange={(e) => { setUserFilter(e.target.value); setPage(1) }} />
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#e5eeff] text-xs font-medium uppercase tracking-wider text-[#434655]">
                  <th className="px-5 py-3">Timestamp</th>
                  <th className="px-5 py-3">User</th>
                  <th className="px-5 py-3">Action</th>
                  <th className="px-5 py-3">Entity Type</th>
                  <th className="px-5 py-3">Entity ID</th>
                  <th className="px-5 py-3">Details</th>
                  <th className="px-5 py-3">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c3c6d7]/20">
                {loading ? (
                  <tr><td colSpan={7} className="px-5 py-12 text-center text-sm text-[#737686]">Dang tai...</td></tr>
                ) : paginated.map((e, i) => (
                  <tr key={i} className="transition-colors hover:bg-[#f2f4f6]/50">
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-[#57657a] font-mono">{e.timestamp}</td>
                    <td className="px-5 py-4 font-semibold text-[#0b1c30]">{e.user}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${actionColor[e.action] || 'text-[#737686] bg-[#737686]/10'}`}>{e.action}</span>
                    </td>
                    <td className="px-5 py-4 text-[#57657a]">{e.target}</td>
                    <td className="px-5 py-4 text-xs font-mono text-[#57657a]">{e.entityId || ''}</td>
                    <td className="px-5 py-4 text-[#57657a] max-w-xs truncate">{e.detail}</td>
                    <td className="px-5 py-4 text-xs font-mono text-[#737686]">{e.ip}</td>
                  </tr>
                ))}
                {!loading && paginated.length === 0 && (
                  <tr><td colSpan={7} className="px-5 py-12 text-center text-sm text-[#737686]">No audit entries match your filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="flex h-9 w-9 items-center justify-center rounded-md border border-[#c3c6d7] text-[#434655] transition-colors hover:bg-[#f2f4f6] disabled:opacity-40">
              <span className="material-symbols-outlined text-[16px]">chevron_left</span>
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button key={p} onClick={() => setPage(p)} className={`flex h-9 w-9 items-center justify-center rounded-md text-sm font-medium transition-colors ${page === p ? "bg-[#004ac6] text-white" : "border border-[#c3c6d7] text-[#434655] hover:bg-[#f2f4f6]"}`}>{p}</button>
            ))}
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="flex h-9 w-9 items-center justify-center rounded-md border border-[#c3c6d7] text-[#434655] transition-colors hover:bg-[#f2f4f6] disabled:opacity-40">
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>
        )}
      </section>
    </LmsShell>
  )
}
