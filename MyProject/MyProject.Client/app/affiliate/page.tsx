"use client"

import { useState } from "react"
import LmsShell from "@/components/lms/lms-shell"

interface ReferralEntry {
  date: string
  referredUser: string
  coursePurchased: string
  commission: number
  status: "Pending" | "Approved" | "Paid"
}

interface PayoutEntry {
  date: string
  amount: number
  status: "Pending" | "Completed"
}

interface DashboardStat {
  label: string
  value: string
  icon: string
  change?: string
}

const referralCode = "DAI2026-TUNG"
const referralLink = "https://daivietlearn.vn/ref/DAI2026-TUNG"

const stats: DashboardStat[] = [
  { label: "Total Clicks", value: "1,284", icon: "ads_click" },
  { label: "Conversions", value: "147", icon: "shopping_cart_checkout" },
  { label: "Conversion Rate", value: "11.4%", icon: "trending_up", change: "+2.3%" },
  { label: "Total Earnings", value: "₫8,750,000", icon: "payments" },
  { label: "Pending Commission", value: "₫2,350,000", icon: "hourglass_bottom" },
]

const recentReferrals: ReferralEntry[] = [
  { date: "22/05/2026", referredUser: "Nguyen Van A", coursePurchased: "Lap trinh Web tu Zero den Hero", commission: 119800, status: "Paid" },
  { date: "20/05/2026", referredUser: "Tran Thi B", coursePurchased: "AI cho hoc tap va cong viec", commission: 159800, status: "Approved" },
  { date: "18/05/2026", referredUser: "Le Van C", coursePurchased: "Digital Marketing thuc chien", commission: 89800, status: "Paid" },
  { date: "15/05/2026", referredUser: "Pham Minh D", coursePurchased: "UI/UX Design can ban", commission: 69800, status: "Approved" },
  { date: "12/05/2026", referredUser: "Hoang Thi E", coursePurchased: "React Native: Xay dung Mobile App", commission: 179800, status: "Pending" },
  { date: "10/05/2026", referredUser: "Vu Van F", coursePurchased: "Data Science voi Python", commission: 139800, status: "Pending" },
]

const payoutHistory: PayoutEntry[] = [
  { date: "01/05/2026", amount: 3200000, status: "Completed" },
  { date: "01/04/2026", amount: 2800000, status: "Completed" },
  { date: "01/03/2026", amount: 1500000, status: "Completed" },
  { date: "01/02/2026", amount: 980000, status: "Completed" },
  { date: "01/01/2026", amount: 500000, status: "Completed" },
]

const statusBadge: Record<string, string> = {
  Pending: "bg-[#ffddb8] text-[#784b00]",
  Approved: "bg-[#dbe1ff] text-[#003ea8]",
  Paid: "bg-[#86f2e4] text-[#006a61]",
  Completed: "bg-[#86f2e4] text-[#006a61]",
}

export default function AffiliateDashboard() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      console.log("Copy failed")
    }
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Affiliate</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Referral Program</h1>
          <p className="mt-2 text-[#434655]">Earn 20% commission on every course purchase made through your referral link.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="relative overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white p-5 shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-[#434655]">{s.label}</span>
                <span className="material-symbols-outlined text-[#004ac6] text-[20px]">{s.icon}</span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-[#0b1c30]">{s.value}</span>
                {s.change && (
                  <span className="flex items-center rounded-full bg-[#006a61]/10 px-2 py-0.5 text-xs text-[#006a61]">
                    <span className="material-symbols-outlined text-[14px]">arrow_upward</span> {s.change}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-[#c3c6d7]/30 bg-white p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
          <h2 className="mb-3 text-lg font-semibold text-[#0b1c30]">Your Referral Link</h2>
          <p className="mb-3 text-sm text-[#434655]">Share this link with friends and earn 20% commission on their first purchase.</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 rounded-lg border border-[#c3c6d7] bg-[#f7f9fb] px-4 py-3 text-sm text-[#0b1c30] font-mono select-all">{referralLink}</div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg bg-[#004ac6] px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              <span className="material-symbols-outlined text-[18px]">{copied ? "check" : "content_copy"}</span>
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-[#57657a]">
            <span className="material-symbols-outlined text-[16px]">info</span>
            Your referral code: <strong className="text-[#004ac6]">{referralCode}</strong>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_400px]">
          <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between border-b border-[#c3c6d7]/30 px-6 py-4">
              <h3 className="text-lg font-semibold text-[#0b1c30]">Recent Referrals</h3>
              <span className="material-symbols-outlined text-[#004ac6] text-[20px]">group_add</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-[#e5eeff] text-xs font-medium uppercase tracking-wider text-[#434655]">
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Referred User</th>
                    <th className="px-6 py-3">Course Purchased</th>
                    <th className="px-6 py-3 text-right">Commission</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c3c6d7]/20">
                  {recentReferrals.map((r, i) => (
                    <tr key={i} className="transition-colors hover:bg-[#f2f4f6]/50">
                      <td className="px-6 py-4 text-[#57657a]">{r.date}</td>
                      <td className="px-6 py-4 font-semibold text-[#0b1c30]">{r.referredUser}</td>
                      <td className="px-6 py-4 text-[#57657a]">{r.coursePurchased}</td>
                      <td className="px-6 py-4 text-right font-bold text-[#004ac6]">{r.commission.toLocaleString()}₫</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusBadge[r.status]}`}>{r.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between border-b border-[#c3c6d7]/30 px-6 py-4">
              <h3 className="text-lg font-semibold text-[#0b1c30]">Payout History</h3>
              <span className="material-symbols-outlined text-[#004ac6] text-[20px]">account_balance</span>
            </div>
            <div className="divide-y divide-[#c3c6d7]/20">
              {payoutHistory.map((p, i) => (
                <div key={i} className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-[#f2f4f6]/50">
                  <div>
                    <div className="text-sm font-semibold text-[#0b1c30]">{p.date}</div>
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold mt-1 ${statusBadge[p.status]}`}>{p.status}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-[#004ac6]">{p.amount.toLocaleString()}₫</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
