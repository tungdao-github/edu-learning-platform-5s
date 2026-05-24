import { Pencil, PlusCircle, Search, Trash2, Truck } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"

const carriers = [
  { name: "Giao hang nhanh", code: "GHN", fee: "15,000 - 50,000", active: true },
  { name: "Giao hang tiet kiem", code: "GHTK", fee: "10,000 - 40,000", active: true },
  { name: "Viettel Post", code: "VTP", fee: "20,000 - 60,000", active: false },
]

export default function AdminShippingPage() {
  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div><p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Van chuyen</p><h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Quan ly van chuyen</h1></div>
          <button className="inline-flex h-10 items-center gap-2 rounded-md bg-[#004ac6] px-4 text-sm font-semibold text-white"><PlusCircle className="h-4 w-4" /> Them hang van chuyen</button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {carriers.map(c => (
            <div key={c.code} className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#dbe1ff]"><Truck className="h-6 w-6 text-[#004ac6]" /></div>
                  <div><h3 className="font-bold text-[#0b1c30]">{c.name}</h3><div className="text-sm text-[#57657a]">Ma: {c.code}</div></div>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${c.active ? "bg-[#86f2e4] text-[#006a61]" : "bg-[#ffdad6] text-[#ba1a1a]"}`}>{c.active ? "Hoat dong" : "Tat"}</span>
              </div>
              <div className="mt-4 text-sm text-[#57657a]">Phi van chuyen: {c.fee}</div>
              <div className="mt-3 flex gap-1">
                <button className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Pencil className="h-4 w-4"/></button>
                <button className="rounded p-1.5 text-[#ba1a1a] hover:bg-[#ffdad6]"><Trash2 className="h-4 w-4"/></button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </LmsShell>
  )
}
