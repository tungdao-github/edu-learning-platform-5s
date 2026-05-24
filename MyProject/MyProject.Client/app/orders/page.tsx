"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { CheckCircle2, Clock, Download, Eye } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getOrders } from "@/lib/data-source"
import { formatVnd } from "@/lib/lms-data"

const statusColor = (status: string) => {
  switch (status) {
    case "completed": return "bg-[#86f2e4] text-[#006a61]"
    case "cancelled": return "bg-[#ffdad6] text-[#ba1a1a]"
    default: return "bg-[#dbe1ff] text-[#003ea8]"
  }
}

const statusIcon = (status: string) => {
  switch (status) {
    case "completed": return <CheckCircle2 className="h-4 w-4 text-[#006a61]" />
    default: return <Clock className="h-4 w-4 text-[#737686]" />
  }
}

const statusLabel: Record<string, string> = {
  completed: "Hoan thanh",
  pending: "Dang xu ly",
  cancelled: "Da huy",
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getOrders()
      if (r.succeeded) setOrders(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Don hang</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Lich su giao dich</h1>
        </div>
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-8 text-[#57657a]">Dang tai...</div>
          ) : orders.length === 0 ? (
            <div className="text-center py-8 text-[#57657a]">Chua co don hang nao</div>
          ) : orders.map((order) => (
            <div key={order.id} className="flex flex-wrap items-center gap-4 rounded-lg border border-[#d6dce6] bg-white p-5">
              <div className="min-w-0 flex-1">
                <div className="font-bold text-[#0b1c30]">Don hang #{order.id}</div>
                <div className="mt-1 flex items-center gap-3 text-sm text-[#57657a]">
                  <span>{order.createdDate}</span>
                  <span>{formatVnd(order.total)}</span>
                  <span>{order.paymentProvider || '—'}</span>
                </div>
              </div>
              <div className="text-right">
                <div className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${statusColor(order.status)}`}>
                  {statusIcon(order.status)}
                  {statusLabel[order.status] || order.status}
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/orders/${order.id}/tracking`} className="flex h-9 items-center gap-1 rounded-md border border-[#c3c6d7] px-3 text-sm font-semibold text-[#434655] hover:bg-[#f2f4f6]">
                  <Eye className="h-4 w-4" /> Chi tiet
                </Link>
                <Link href={`/invoice/INV-${String(order.id).padStart(3, '0')}`} className="flex h-9 items-center gap-1 rounded-md border border-[#c3c6d7] px-3 text-sm font-semibold text-[#434655] hover:bg-[#f2f4f6]">
                  <Download className="h-4 w-4" /> Hoa don
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </LmsShell>
  )
}
