"use client"

import { useState, useEffect } from "react"
import { MapPin, Pencil, PlusCircle, Trash2 } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getAddressList, saveAddress, deleteAddress } from "@/lib/data-source"

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<any[]>([])
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getAddressList()
      if (r.succeeded) setAddresses(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  const setDefault = async (id: number) => {
    const r = await saveAddress({ id, isDefault: true })
    if (r.succeeded) {
      setAddresses(addresses.map(a => ({ ...a, default: a.id === id })))
      showToast('Da dat dia chi mac dinh')
    }
  }

  const handleDelete = async (id: number) => {
    const r = await deleteAddress(id)
    if (r.succeeded) {
      setAddresses(prev => prev.filter(a => a.id !== id))
      showToast('Da xoa dia chi')
    }
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Dia chi</p>
            <h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Quan ly dia chi</h1>
          </div>
          <button onClick={() => showToast('Tinh nang them dia chi dang phat trien')} className="inline-flex h-10 items-center gap-2 rounded-md bg-[#004ac6] px-4 text-sm font-semibold text-white">
            <PlusCircle className="h-4 w-4" /> Them dia chi
          </button>
        </div>
        <div className="space-y-4">
          {loading ? (
            <div className="py-8 text-center text-sm text-[#57657a]">Dang tai...</div>
          ) : addresses.length === 0 ? (
            <div className="py-8 text-center text-sm text-[#57657a]">Chua co dia chi</div>
          ) : addresses.map((addr) => (
            <div key={addr.id} className={`rounded-lg border p-5 ${addr.isDefault || addr.default ? "border-[#004ac6] bg-[#eeefff]" : "border-[#d6dce6] bg-white"}`}>
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <MapPin className={`mt-1 h-5 w-5 shrink-0 ${addr.isDefault || addr.default ? "text-[#004ac6]" : "text-[#737686]"}`} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#0b1c30]">{addr.name || addr.label}</span>
                      <span className="text-sm text-[#57657a]">| {addr.phone}</span>
                      {(addr.isDefault || addr.default) && <span className="rounded bg-[#004ac6] px-2 py-0.5 text-xs font-bold text-white">Mac dinh</span>}
                    </div>
                    <p className="mt-1 text-sm text-[#57657a]">{addr.street || addr.address}, {addr.city}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {!(addr.isDefault || addr.default) && <button onClick={() => setDefault(addr.id)} className="rounded px-2 py-1 text-xs font-semibold text-[#004ac6] hover:bg-[#dbe1ff]">Dat mac dinh</button>}
                  <button onClick={() => showToast('Chinh sua dia chi')} className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Pencil className="h-4 w-4" /></button>
                  {!(addr.isDefault || addr.default) && <button onClick={() => handleDelete(addr.id)} className="rounded p-1.5 text-[#ba1a1a] hover:bg-[#ffdad6]"><Trash2 className="h-4 w-4" /></button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </LmsShell>
  )
}
