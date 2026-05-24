"use client"

import { useState, useEffect } from "react"
import { CreditCard, QrCode, Wallet } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getAdminPaymentConfigs, updatePaymentConfig } from "@/lib/data-source"

const iconMap: Record<string, any> = { MoMo: QrCode, VNPay: CreditCard, ZaloPay: Wallet }

export default function AdminPaymentsPage() {
  const [gateways, setGateways] = useState<any[]>([])
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      const r = await getAdminPaymentConfigs()
      if (r.succeeded) setGateways(r.response ?? [])
    })()
  }, [])

  const handleModeChange = async (id: string, mode: string) => {
    const r = await updatePaymentConfig(id, { mode })
    if (r.succeeded) showToast('Da cap nhat che do cho ' + id.toUpperCase())
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8"><p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Thanh toan</p><h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Cong thanh toan</h1></div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {gateways.map(g => {
            const Icon = iconMap[g.name] || CreditCard
            return (
              <div key={g.id} className="rounded-lg border border-[#d6dce6] bg-white p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#dbe1ff]"><Icon className="h-6 w-6 text-[#004ac6]" /></div>
                    <div><h3 className="font-bold text-[#0b1c30]">{g.name}</h3><div className="text-sm text-[#57657a]">{g.partnerCode || g.merchantId || g.appId || '••••••••'}</div></div>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${g.enabled ? "bg-[#86f2e4] text-[#006a61]" : "bg-[#ffddb8] text-[#784b00]"}`}>{g.enabled ? "Hoat dong" : "Bao tri"}</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <select onChange={e => handleModeChange(g.id, e.target.value)} className="flex-1 rounded-md border border-[#c3c6d7] px-2 py-1.5 text-xs">
                    <option value="test">Test mode</option>
                    <option value="live">Live mode</option>
                  </select>
                  <button onClick={() => showToast('Tinh nang cau hinh chi tiet dang phat trien')} className="rounded-md border border-[#c3c6d7] px-3 py-1.5 text-xs font-semibold text-[#434655]">Cau hinh</button>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </LmsShell>
  )
}
