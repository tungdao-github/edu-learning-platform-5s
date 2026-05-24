"use client"

import { useState } from "react"
import LmsShell from "@/components/lms/lms-shell"

const gateways = [
  { id: "momo", name: "MoMo", desc: "Vi dien tu pho bien nhat Viet Nam", fee: "2.5%", min: "10,000 VND", logo: "💜", enabled: true, testMode: true },
  { id: "vnpay", name: "VNPay", desc: "Cong thanh toan qua ngan hang noi dia", fee: "2.2%", min: "5,000 VND", logo: "🔵", enabled: true, testMode: true },
  { id: "zalopay", name: "ZaloPay", desc: "Thanh toan qua ZaloPay va ngan hang lien ket", fee: "2.8%", min: "10,000 VND", logo: "🟢", enabled: false, testMode: false },
  { id: "stripe", name: "Stripe", desc: "Thanh toan quoc te (Visa, MasterCard, PayPal)", fee: "2.9% + $0.30", min: "$1.00", logo: "💳", enabled: false, testMode: false },
]

export default function PaymentConfigPage() {
  const [configs, setConfigs] = useState(gateways)
  const [selected, setSelected] = useState<string>("momo")

  const current = configs.find((g) => g.id === selected)!

  const toggle = (id: string) => {
    setConfigs((prev) => prev.map((g) => (g.id === id ? { ...g, enabled: !g.enabled } : g)))
  }

  const toggleTest = (id: string) => {
    setConfigs((prev) => prev.map((g) => (g.id === id ? { ...g, testMode: !g.testMode } : g)))
  }

  return (
    <LmsShell>
      <div className="mx-auto max-w-5xl py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0b1c30]">Payment Gateways</h1>
          <p className="text-sm text-[#434655]">Configure payment providers for your marketplace</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-1">
            {configs.map((g) => (
              <button key={g.id} onClick={() => setSelected(g.id)} className={`flex w-full items-center justify-between rounded-lg border p-4 text-left transition-all ${selected === g.id ? "border-[#004ac6] bg-[#e5eeff]" : "border-[#c3c6d7] bg-white hover:bg-[#f8f9ff]"}`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{g.logo}</span>
                  <div>
                    <p className="text-sm font-bold text-[#0b1c30]">{g.name}</p>
                    <p className="text-xs text-[#434655]">{g.desc}</p>
                  </div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center" onClick={(e) => e.stopPropagation()}>
                  <input type="checkbox" className="peer sr-only" checked={g.enabled} onChange={() => toggle(g.id)} />
                  <div className="h-5 w-9 rounded-full bg-[#c3c6d7] after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:bg-[#004ac6] peer-checked:after:translate-x-full" />
                </label>
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-[#c3c6d7] bg-white p-6 shadow-sm lg:col-span-2">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#0b1c30]">{current.logo} {current.name}</h2>
                <p className="text-sm text-[#434655]">{current.desc}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#434655]">{current.enabled ? "Live" : "Disabled"}</span>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" checked={current.enabled} onChange={() => toggle(current.id)} />
                  <div className="h-5 w-9 rounded-full bg-[#c3c6d7] after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:bg-[#004ac6] peer-checked:after:translate-x-full" />
                </label>
              </div>
            </div>

            <div className="mb-6 flex gap-4 rounded bg-[#f8f9ff] p-4">
              <div className="flex-1"><span className="text-xs text-[#434655]">Processing Fee</span><p className="text-sm font-bold text-[#0b1c30]">{current.fee}</p></div>
              <div className="flex-1"><span className="text-xs text-[#434655]">Min Amount</span><p className="text-sm font-bold text-[#0b1c30]">{current.min}</p></div>
              <div className="flex-1"><span className="text-xs text-[#434655]">Test Mode</span>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" checked={current.testMode} onChange={() => toggleTest(current.id)} />
                  <div className="h-5 w-9 rounded-full bg-[#c3c6d7] after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:bg-[#f59e0b] peer-checked:after:translate-x-full" />
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#0b1c30]">API Credentials</h3>
              <div><label className="mb-1 block text-xs text-[#434655]">Partner Code / Merchant ID</label><input className="w-full rounded border border-[#c3c6d7] bg-[#f8f9ff] px-4 py-2 text-sm" defaultValue={`${current.id}_partner_code`} /></div>
              <div><label className="mb-1 block text-xs text-[#434655]">Access Key / Secret Key</label><input className="w-full rounded border border-[#c3c6d7] bg-[#f8f9ff] px-4 py-2 text-sm font-mono" type="password" defaultValue="••••••••••••••••" /></div>
              <div><label className="mb-1 block text-xs text-[#434655]">Webhook / Callback URL</label><input className="w-full rounded border border-[#c3c6d7] bg-[#f8f9ff] px-4 py-2 text-sm" defaultValue={`https://api.projectlms.dev/payments/${current.id}/callback`} /></div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-[#c3c6d7] pt-4">
              <button className="rounded border border-[#004ac6] px-4 py-2 text-sm text-[#004ac6]">Test Connection</button>
              <button className="rounded bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white">Save Config</button>
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
