"use client"

import { useState } from "react"
import LmsShell from "@/components/lms/lms-shell"

export default function AdminOrderDetailClient() {
  const [tab, setTab] = useState("details")

  return (
    <LmsShell>
      <div className="mx-auto max-w-5xl py-8">
        <div className="mb-6 rounded-r-lg border-b border-r border-[#c3c6d7] border-l-4 border-l-[#004ac6] bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-xl font-bold text-[#0b1c30]">Order #ORD-2026-0042</h1>
              <p className="mt-1 text-sm text-[#434655]">Placed on 15 May 2026 at 14:23 &middot; 3 items</p>
            </div>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">Paid</span>
          </div>
        </div>

        <div className="mb-6 flex gap-2">
          {["details", "refund", "history"].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize ${tab === t ? "bg-[#004ac6] text-white" : "bg-[#e6e8ea] text-[#434655]"}`}>{t}</button>
          ))}
        </div>

        {tab === "details" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <div className="rounded-lg border border-[#c3c6d7] bg-white p-5 shadow-sm">
                <h2 className="mb-3 text-sm font-bold text-[#0b1c30]">Order Items</h2>
                {[
                  { title: "Lap trinh Web tu Zero den Hero", price: "$599", qty: 1 },
                  { title: "AI cho hoc tap va cong viec", price: "$799", qty: 1 },
                  { title: "Digital Marketing thuc chien", price: "$449", qty: 1 },
                ].map((item) => (
                  <div key={item.title} className="flex items-center justify-between border-b border-[#eef0f5] py-3 last:border-0">
                    <div><p className="text-sm text-[#0b1c30]">{item.title}</p><p className="text-xs text-[#434655]">Qty: {item.qty}</p></div>
                    <span className="text-sm font-medium text-[#0b1c30]">{item.price}</span>
                  </div>
                ))}
                <div className="mt-2 flex justify-between border-t border-[#c3c6d7] pt-3">
                  <span className="text-sm font-bold text-[#0b1c30]">Total</span>
                  <span className="text-sm font-bold text-[#0b1c30]">$1,847</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-lg border border-[#c3c6d7] bg-white p-5 shadow-sm">
                <h2 className="mb-3 text-sm font-bold text-[#0b1c30]">Customer</h2>
                <p className="text-sm text-[#0b1c30]">Nguyen Van A</p>
                <p className="text-xs text-[#434655]">nguyenvana@example.com</p>
              </div>
              <div className="rounded-lg border border-[#c3c6d7] bg-white p-5 shadow-sm">
                <h2 className="mb-3 text-sm font-bold text-[#0b1c30]">Payment</h2>
                <p className="text-sm text-[#0b1c30]">MoMo</p>
                <p className="text-xs text-[#434655]">Transaction: MOMO-20260515-0042</p>
                <p className="text-xs text-[#434655]">Status: <span className="font-medium text-green-700">Success</span></p>
              </div>
            </div>
          </div>
        )}

        {tab === "refund" && (
          <div className="rounded-lg border border-[#c3c6d7] bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-bold text-[#0b1c30]">Process Refund</h2>
            <div className="space-y-4">
              <div><label className="mb-1 block text-xs text-[#434655]">Refund Amount</label><input className="w-full max-w-xs rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm" defaultValue="1847" /></div>
              <div><label className="mb-1 block text-xs text-[#434655]">Reason</label>
                <select className="w-full max-w-md rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm">
                  <option>Select reason</option><option>Student request</option><option>Duplicate purchase</option><option>Course quality issue</option><option>Technical issue</option>
                </select>
              </div>
              <div><label className="mb-1 block text-xs text-[#434655]">Notes</label><textarea className="min-h-[80px] w-full max-w-md resize-none rounded border border-[#c3c6d7] bg-white p-3 text-sm" placeholder="Internal notes..." /></div>
              <div className="flex gap-3">
                <button className="rounded bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Process Refund</button>
                <button className="rounded border border-[#c3c6d7] px-4 py-2 text-sm text-[#434655]">Cancel</button>
              </div>
            </div>
          </div>
        )}

        {tab === "history" && (
          <div className="overflow-hidden rounded-lg border border-[#c3c6d7] bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#c3c6d7] bg-[#f8f9ff]">
                <tr><th className="px-4 py-3 font-semibold text-[#0b1c30]">Date</th><th className="px-4 py-3 font-semibold text-[#0b1c30]">Action</th><th className="px-4 py-3 font-semibold text-[#0b1c30]">User</th><th className="px-4 py-3 font-semibold text-[#0b1c30]">Detail</th></tr>
              </thead>
              <tbody>
                {[
                  { date: "15/05/2026 14:23", action: "Order placed", user: "Nguyen Van A", detail: "3 items via MoMo" },
                  { date: "15/05/2026 14:23", action: "Payment received", user: "System", detail: "MOMO-20260515-0042 approved" },
                  { date: "15/05/2026 14:25", action: "Enrollment created", user: "System", detail: "3 courses enrolled" },
                  { date: "16/05/2026 09:00", action: "Admin viewed", user: "admin@projectlms.dev", detail: "Order detail page" },
                ].map((h, i) => (
                  <tr key={i} className="border-b border-[#eef0f5] last:border-0 hover:bg-[#f8f9ff]/50">
                    <td className="px-4 py-3 text-xs text-[#434655]">{h.date}</td>
                    <td className="px-4 py-3 text-sm text-[#0b1c30]">{h.action}</td>
                    <td className="px-4 py-3 text-sm text-[#434655]">{h.user}</td>
                    <td className="px-4 py-3 text-sm text-[#434655]">{h.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </LmsShell>
  )
}
