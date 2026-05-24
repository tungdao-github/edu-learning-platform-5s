"use client"

import { useState } from "react"
import { ImagePlus, Save } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { saveSystemConfig } from "@/lib/data-source"

export default function AdminConfigPage() {
  const [form, setForm] = useState({ name: 'DaiViet Learn', email: 'contact@daivietlearn.com', phone: '+84 123 456 789', address: 'Ha Noi, Viet Nam', footer: 'DaiViet Learn - Nen tang hoc truc tuyen hang dau Viet Nam', links: 'Ve chung toi\nChinh sach bao mat\nDieu khoan su dung' })
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const handleSave = async () => {
    setSaving(true)
    const r = await saveSystemConfig(form)
    if (r.succeeded) { setToast('Da luu cau hinh!'); setTimeout(() => setToast(null), 3000) }
    setSaving(false)
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8"><p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Cau hinh</p><h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Cau hinh he thong</h1></div>
        <div className="space-y-6">
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="font-bold text-[#0b1c30]">Thong tin chung</h2>
            <div className="mt-4 space-y-4">
              <div><label className="block text-sm font-semibold text-[#434655]">Ten he thong</label><input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} /></div>
              <div><label className="block text-sm font-semibold text-[#434655]">Email lien he</label><input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} /></div>
              <div><label className="block text-sm font-semibold text-[#434655]">So dien thoai</label><input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))} /></div>
              <div><label className="block text-sm font-semibold text-[#434655]">Dia chi</label><input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm" value={form.address} onChange={e => setForm(p => ({...p, address: e.target.value}))} /></div>
            </div>
          </div>
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="font-bold text-[#0b1c30]">Logo & Thuong hieu</h2>
            <div className="mt-4 flex items-center gap-6">
              <div className="grid h-24 w-24 place-items-center rounded-lg border-2 border-dashed border-[#c3c6d7] bg-[#f7f9fb] text-center cursor-pointer hover:border-[#004ac6]">
                <div><ImagePlus className="mx-auto h-6 w-6 text-[#737686]" /><span className="text-xs text-[#737686]">Logo</span></div>
              </div>
              <div className="grid h-16 w-48 place-items-center rounded-lg border-2 border-dashed border-[#c3c6d7] bg-[#f7f9fb] cursor-pointer hover:border-[#004ac6]">
                <div><ImagePlus className="mx-auto h-5 w-5 text-[#737686]" /><span className="text-xs text-[#737686]">Favicon</span></div>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="font-bold text-[#0b1c30]">Footer</h2>
            <div className="mt-4 space-y-4">
              <div><label className="block text-sm font-semibold text-[#434655]">Noi dung footer</label><textarea className="mt-2 h-24 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 py-2 text-sm" value={form.footer} onChange={e => setForm(p => ({...p, footer: e.target.value}))} /></div>
              <div><label className="block text-sm font-semibold text-[#434655]">Lien ket (moi dong mot link)</label><textarea className="mt-2 h-20 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 py-2 text-sm" value={form.links} onChange={e => setForm(p => ({...p, links: e.target.value}))} /></div>
            </div>
          </div>
          <div className="flex justify-end">
            <button onClick={handleSave} disabled={saving} className="inline-flex h-10 items-center gap-2 rounded-md bg-[#004ac6] px-5 font-semibold text-white disabled:opacity-60"><Save className="h-4 w-4" /> {saving ? 'Dang luu...' : 'Luu cau hinh'}</button>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
