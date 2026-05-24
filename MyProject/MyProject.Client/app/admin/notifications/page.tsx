"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getNotifications, markNotificationRead } from "@/lib/data-source"

const statuses = ["All Status", "Active", "Scheduled", "Drafts"]
const audiences = ["All", "Students", "Instructors", "Staff"]

export default function AdminNotificationsPage() {
  const [status, setStatus] = useState("All Status")
  const [audience, setAudience] = useState("All")
  const [search, setSearch] = useState("")
  const [notifications, setNotifications] = useState<any[]>([])
  const [toast, setToast] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getNotifications()
      if (r.succeeded) setNotifications(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  const handleMarkRead = async (id: number) => {
    await markNotificationRead(id)
    showToast('Da danh dau da doc')
  }

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Notifications</h1>
            <p className="text-sm text-[#434655]">Manage system-wide announcements and broadcasts</p>
          </div>
          <button onClick={() => showToast('Tinh nang tao thong bao dang phat trien')} className="flex items-center gap-2 rounded-lg bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003ea8]">
            <span className="material-symbols-outlined text-[18px]">add</span> Create New Announcement
          </button>
        </div>

        <div className="mb-6 grid grid-cols-3 gap-4">
          {[
            { label: "Total Reach", value: "14.2k", delta: "+12%" },
            { label: "Avg Open Rate", value: "68%", delta: "+4%" },
            { label: "Click-Through Rate", value: "24%", delta: "Flat" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-[#c3c6d7]/30 bg-white p-4">
              <p className="text-xs text-[#434655]">{s.label}</p>
              <p className="mt-1 text-2xl font-bold text-[#0b1c30]">{s.value}</p>
              <p className="mt-1 text-xs text-[#006a61]">{s.delta}</p>
            </div>
          ))}
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg bg-[#e5eeff] p-3">
          <input className="flex-1 rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm min-w-[200px]" placeholder="Search announcements..." value={search} onChange={e => setSearch(e.target.value)} />
          <select className="rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm" value={audience} onChange={e => setAudience(e.target.value)}>
            {audiences.map((a) => <option key={a}>{a}</option>)}
          </select>
          <div className="flex gap-1">
            {statuses.map((s) => (
              <button key={s} onClick={() => setStatus(s)} className={`rounded-lg px-3 py-2 text-xs font-medium ${status === s ? "bg-[#004ac6] text-white" : "bg-white text-[#434655] hover:bg-[#d3e4fe]"}`}>{s}</button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#e5eeff] text-xs font-medium uppercase text-[#434655]">
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c3c6d7]/20">
                {loading ? (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-sm text-[#434655]">Loading...</td></tr>
                ) : notifications.length === 0 ? (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-sm text-[#434655]">Khong co thong bao</td></tr>
                ) : notifications.map((a) => (
                  <tr key={a.id} className="transition-colors hover:bg-[#f2f4f6]">
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#0b1c30]">{a.title}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#434655] max-w-xs truncate">{a.message}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded px-2 py-0.5 text-xs font-medium ${a.isRead ? "bg-[#737686]/10 text-[#737686]" : "bg-[#004ac6]/10 text-[#004ac6]"}`}>{a.isRead ? "Da doc" : "Chua doc"}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#434655]">{a.createdDate}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {!a.isRead && <button onClick={() => handleMarkRead(a.id)} className="rounded p-1 text-[#004ac6] hover:bg-[#e5eeff]"><span className="material-symbols-outlined text-sm">mark_email_read</span></button>}
                        <button className="rounded p-1 text-[#434655] hover:bg-[#e5eeff]"><span className="material-symbols-outlined text-sm">more_vert</span></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-[#c3c6d7]/20 px-4 py-3">
            <span className="text-xs text-[#434655]">Page {page}</span>
            <div className="flex gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} className="rounded px-3 py-1 text-xs text-[#434655] hover:bg-[#e5eeff]">Prev</button>
              <button className="rounded bg-[#004ac6] px-3 py-1 text-xs text-white">{page}</button>
              <button onClick={() => setPage(p => p + 1)} className="rounded px-3 py-1 text-xs text-[#434655] hover:bg-[#e5eeff]">Next</button>
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
