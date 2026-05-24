"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getWithdrawalHistory, requestPayout } from "@/lib/data-source"

interface WithdrawalRequest { amount: number; bankName: string; accountNumber: string; accountHolder: string }

const statusColors: Record<string, string> = {
  Completed: "bg-green-100 text-green-800",
  Pending: "bg-orange-100 text-orange-800",
  Processing: "bg-blue-100 text-blue-800",
  Rejected: "bg-red-100 text-red-800",
}
const statusIcons: Record<string, string> = {
  Completed: "check_circle", Pending: "schedule", Processing: "sync", Rejected: "cancel",
}

function formatVnd(amount: number) { return amount.toLocaleString("vi-VN") + " VND" }

export default function InstructorWithdrawalsPage() {
  const [form, setForm] = useState<WithdrawalRequest>({ amount: 0, bankName: "", accountNumber: "", accountHolder: "" })
  const [submitting, setSubmitting] = useState(false)
  const [history, setHistory] = useState<any[]>([])
  const [summary, setSummary] = useState<any>(null)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      const r = await getWithdrawalHistory()
      if (r.succeeded) setHistory(r.response ?? [])
    })()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    const r = await requestPayout(form.amount, form.bankName)
    if (r.succeeded) {
      showToast('Da gui yeu cau rut tien!')
      setForm({ amount: 0, bankName: "", accountNumber: "", accountHolder: "" })
    }
    setSubmitting(false)
  }

  const totalWithdrawn = history.filter((h: any) => h.status === 'completed').reduce((s: number, h: any) => s + h.amount, 0)
  const pendingTotal = history.filter((h: any) => h.status === 'pending').reduce((s: number, h: any) => s + h.amount, 0)

  return (
    <LmsShell>
      <div className="mx-auto max-w-6xl py-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0b1c30]">Withdrawals</h1>
          <p className="text-sm text-[#434655]">Manage your payouts and withdrawal requests</p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Total Withdrawn", value: formatVnd(totalWithdrawn), icon: "account_balance" },
            { label: "Pending", value: formatVnd(pendingTotal), icon: "hourglass_empty" },
            { label: "Available", value: formatVnd(12450000), icon: "wallet" },
          ].map((card) => (
            <div key={card.label} className="rounded-xl border border-[#c3c6d7] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8edff]">
                  <span className="material-symbols-outlined text-[#004ac6]">{card.icon}</span>
                </div>
                <div><p className="text-xs text-[#434655]">{card.label}</p><p className="text-lg font-bold text-[#0b1c30]">{card.value}</p></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#c3c6d7] bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-bold text-[#0b1c30]">Request Withdrawal</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#434655]">Amount (VND)</label>
                <input type="number" required min={10000} step={10000} placeholder="Enter amount..." value={form.amount || ""} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm focus:border-[#004ac6] focus:outline-none" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#434655]">Bank Name</label>
                <select required value={form.bankName} onChange={(e) => setForm({ ...form, bankName: e.target.value })} className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm focus:border-[#004ac6] focus:outline-none">
                  <option value="">Select bank...</option>
                  <option value="Vietcombank">Vietcombank</option><option value="Techcombank">Techcombank</option>
                  <option value="BIDV">BIDV</option><option value="VietinBank">VietinBank</option>
                  <option value="MB Bank">MB Bank</option><option value="ACB">ACB</option><option value="TPBank">TPBank</option><option value="MoMo">MoMo</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#434655]">Account Number</label>
                <input type="text" required placeholder="Enter account number..." value={form.accountNumber} onChange={(e) => setForm({ ...form, accountNumber: e.target.value })} className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm focus:border-[#004ac6] focus:outline-none" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#434655]">Account Holder</label>
                <input type="text" required placeholder="Enter account holder name..." value={form.accountHolder} onChange={(e) => setForm({ ...form, accountHolder: e.target.value })} className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm focus:border-[#004ac6] focus:outline-none" />
              </div>
              <button type="submit" disabled={submitting} className="w-full rounded bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003ea8] disabled:opacity-50">
                {submitting ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold text-[#0b1c30]">Withdrawal History</h2>
            <div className="overflow-hidden rounded-xl border border-[#c3c6d7] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#c3c6d7] bg-[#f8f9ff]">
                  <tr><th className="px-4 py-3 font-semibold text-[#0b1c30]">Date</th><th className="px-4 py-3 font-semibold text-[#0b1c30]">Amount</th><th className="px-4 py-3 font-semibold text-[#0b1c30]">Method</th><th className="px-4 py-3 font-semibold text-[#0b1c30]">Status</th></tr>
                </thead>
                <tbody>
                  {history.length === 0 ? (
                    <tr><td colSpan={4} className="px-4 py-8 text-center text-sm text-[#434655]">Chua co lich su rut tien</td></tr>
                  ) : history.map((w: any, i: number) => (
                    <tr key={w.id || i} className="border-b border-[#eef0f5] last:border-0 hover:bg-[#f8f9ff]/50">
                      <td className="px-4 py-3 text-xs text-[#434655]">{w.date}</td>
                      <td className="px-4 py-3 font-medium text-[#0b1c30]">{formatVnd(w.amount)}</td>
                      <td className="px-4 py-3 text-[#434655]">{w.method} - {w.bank}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusColors[w.status] || 'bg-gray-100 text-gray-800'}`}>
                          <span className="material-symbols-outlined text-[12px]">{statusIcons[w.status] || 'schedule'}</span>
                          {w.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
