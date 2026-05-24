"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getInstructorRevenueData, requestPayout } from "@/lib/data-source"

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const revenueData = [4200, 3800, 5100, 4700, 6200, 5800, 6400, 7100, 6900, 7500, 8200, 8900]
const maxRev = Math.max(...revenueData)

export default function InstructorRevenuePage() {
  const [period, setPeriod] = useState("Yearly")
  const [revenue, setRevenue] = useState<any>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getInstructorRevenueData()
      if (r.succeeded) setRevenue(r.response)
      setLoading(false)
    })()
  }, [])

  const handleRequestPayout = async () => {
    const r = await requestPayout(revenue?.available || 0, 'bank_transfer')
    if (r.succeeded) showToast('Da gui yeu cau rut tien!')
  }

  const payouts = revenue?.withdrawals ?? [
    { id: 1, date: "15/05/2026", amount: 4200, status: "Completed", method: "Bank Transfer", ref: "PO-2026-001" },
    { id: 2, date: "15/04/2026", amount: 3800, status: "Completed", method: "Bank Transfer", ref: "PO-2026-002" },
  ]

  return (
    <LmsShell>
      <div className="mx-auto max-w-6xl py-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Revenue</h1>
            <p className="text-sm text-[#434655]">Track your earnings and manage payouts</p>
          </div>
          <div className="flex gap-2">
            <select className="rounded border border-[#c3c6d7] bg-white px-3 py-2 text-sm" value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option>Yearly</option><option>Monthly</option><option>Weekly</option>
            </select>
            <button onClick={handleRequestPayout} disabled={loading || !revenue?.available} className="rounded bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">Request Payout</button>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Total Revenue", value: revenue ? (revenue.total / 1000000).toFixed(0) + ' VND' : "$62,700", delta: "+18.4%" },
            { label: "Available Balance", value: revenue ? (revenue.available / 1000000).toFixed(0) + ' VND' : "$12,450", delta: "Ready to withdraw" },
            { label: "Pending Payout", value: revenue ? (revenue.pending / 1000000).toFixed(0) + ' VND' : "$4,700", delta: "Processing" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-[#c3c6d7] bg-white p-5 shadow-sm">
              <p className="text-xs text-[#434655]">{s.label}</p>
              <p className="mt-1 text-2xl font-bold text-[#0b1c30]">{s.value}</p>
              <p className="mt-1 text-xs text-[#006a61]">{s.delta}</p>
            </div>
          ))}
        </div>

        <div className="mb-6 rounded-lg border border-[#c3c6d7] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-bold text-[#0b1c30]">Revenue Trend</h2>
          <div className="flex items-end gap-2" style={{ height: 160 }}>
            {revenueData.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[10px] text-[#434655]">${(v / 1000).toFixed(1)}k</span>
                <div className="w-full rounded-t bg-[#004ac6] transition-all hover:bg-[#004ac6]/80" style={{ height: `${(v / maxRev) * 120}px`, minHeight: 8 }} />
                <span className="text-[10px] text-[#434655]">{months[i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#c3c6d7] bg-white">
          <div className="flex items-center justify-between border-b border-[#c3c6d7] px-4 py-3">
            <h2 className="text-sm font-bold text-[#0b1c30]">Payout History</h2>
            <button onClick={() => showToast('Xem tat ca lich su')} className="text-xs text-[#004ac6]">View All</button>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#c3c6d7] bg-[#f8f9ff]">
              <tr>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Date</th>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Amount</th>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Method</th>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Reference</th>
                <th className="px-4 py-3 font-semibold text-[#0b1c30]">Status</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((p: any) => (
                <tr key={p.id || p.ref} className="border-b border-[#eef0f5] last:border-0 hover:bg-[#f8f9ff]/50">
                  <td className="px-4 py-3 text-[#434655]">{p.date}</td>
                  <td className="px-4 py-3 font-medium text-[#0b1c30]">{(p.amount || 0).toLocaleString()} VND</td>
                  <td className="px-4 py-3 text-[#434655]">{p.method || 'Bank Transfer'}</td>
                  <td className="px-4 py-3 text-[#434655]">{p.ref || `PO-${p.id}`}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${p.status === "Completed" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`}>{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </LmsShell>
  )
}
