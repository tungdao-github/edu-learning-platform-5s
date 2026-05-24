"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getCourses, placeOrder } from "@/lib/data-source"

const flashDeals = [
  { id: 1, title: "Lap trinh Web tu Zero den Hero", original: 999000, sale: 299000, sold: 847, quota: 1000, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=80", endsIn: "02:14:35" },
  { id: 2, title: "Data Science voi Python", original: 1199000, sale: 499000, sold: 523, quota: 500, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=200&q=80", endsIn: "05:42:10" },
  { id: 3, title: "React Native Mobile App", original: 1299000, sale: 399000, sold: 312, quota: 300, image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=200&q=80", endsIn: "08:30:00" },
]

export default function FlashSalePage() {
  const [notify, setNotify] = useState<number[]>([])
  const [buying, setBuying] = useState<number | null>(null)

  useEffect(() => { getCourses().then(r => { if (r.error) console.warn(r.error.message) }) }, [])

  const toggleNotify = (id: number) => {
    setNotify(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const handleBuy = async (dealId: number) => {
    setBuying(dealId)
    const r = await placeOrder([dealId], 'momo')
    if (r.succeeded && r.response?.paymentUrl) {
      window.location.href = r.response.paymentUrl
    } else if (r.succeeded) {
      window.location.href = '/payment-success'
    } else {
      alert(r.error?.message || 'Mua that bai')
    }
    setBuying(null)
  }

  return (
    <LmsShell>
      <div className="mx-auto max-w-5xl py-8">
        <div className="mb-8 rounded-lg bg-gradient-to-r from-[#dc2626] to-[#ea580c] p-8 text-center text-white shadow-lg">
          <h1 className="text-3xl font-black uppercase tracking-wider">Flash Sale</h1>
          <p className="mt-2 text-lg opacity-90">Deals that burn bright &mdash; grab yours before they&apos;re gone!</p>
        </div>

        <div className="space-y-6">
          {flashDeals.map((deal) => {
            const pct = Math.round((deal.sold / deal.quota) * 100)
            return (
              <div key={deal.id} className="overflow-hidden rounded-lg border border-[#c3c6d7] bg-white shadow-sm">
                <div className="flex flex-col sm:flex-row">
                  <div className="h-48 w-full shrink-0 sm:h-auto sm:w-56">
                    <img src={deal.image} alt={deal.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className="rounded bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase text-red-700">Limited</span>
                        <span className="flex items-center gap-1 text-xs text-[#434655]"><span className="material-symbols-outlined text-[14px]">schedule</span> Ends in {deal.endsIn}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0b1c30]">{deal.title}</h3>
                      <div className="mt-2 flex items-center gap-3">
                        <span className="text-2xl font-black text-[#dc2626]">{deal.sale.toLocaleString()}đ</span>
                        <span className="text-sm text-[#434655] line-through">{deal.original.toLocaleString()}đ</span>
                        <span className="rounded bg-green-100 px-2 py-0.5 text-[11px] font-bold text-green-700">-{Math.round((1 - deal.sale / deal.original) * 100)}%</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="mb-1 flex items-center justify-between text-xs text-[#434655]">
                        <span>{deal.sold} sold</span>
                        <span>Quota: {deal.quota}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-[#fee2e2]">
                        <div className="h-full rounded-full bg-[#dc2626] transition-all" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <button onClick={() => handleBuy(deal.id)} disabled={buying === deal.id} className="rounded bg-[#dc2626] px-5 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#b91c1c] disabled:opacity-60">
                        {buying === deal.id ? 'Dang xu ly...' : 'Buy Now'}
                      </button>
                      <button onClick={() => toggleNotify(deal.id)} className={`rounded border px-4 py-2 text-sm ${notify.includes(deal.id) ? "border-[#004ac6] text-[#004ac6]" : "border-[#c3c6d7] text-[#434655]"}`}>
                        {notify.includes(deal.id) ? 'Notifying' : 'Notify Me'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </LmsShell>
  )
}
