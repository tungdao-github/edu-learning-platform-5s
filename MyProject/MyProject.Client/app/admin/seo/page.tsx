"use client"

import { useState } from "react"
import { Globe, Save, Search, ShieldCheck } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { saveSystemConfig } from "@/lib/data-source"

export default function AdminSeoPage() {
  const [title, setTitle] = useState("DaiViet Learn - Hoc truc tuyen")
  const [desc, setDesc] = useState("Nen tang hoc truc tuyen hang dau Viet Nam voi khoa hoc lap trinh, marketing, thiet ke va AI.")
  const [ogTitle, setOgTitle] = useState("DaiViet Learn")
  const [ogImage, setOgImage] = useState("")
  const [ogType, setOgType] = useState("website")
  const [toast, setToast] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  const handleSave = async () => {
    setSaving(true)
    const r = await saveSystemConfig({ title, description: desc, ogTitle, ogImage, ogType })
    if (r.succeeded) showToast('Da luu cau hinh SEO!')
    setSaving(false)
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8"><p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / SEO</p><h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Cau hinh SEO</h1></div>
        <div className="space-y-6">
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="font-bold text-[#0b1c30]">Meta mac dinh</h2>
            <div className="mt-4 space-y-4">
              <div><label className="block text-sm font-semibold text-[#434655]">Tieu de mac dinh</label><input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6]" value={title} onChange={e => setTitle(e.target.value)} /></div>
              <div><label className="block text-sm font-semibold text-[#434655]">Mo ta mac dinh</label><textarea className="mt-2 h-20 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 py-2 text-sm" value={desc} onChange={e => setDesc(e.target.value)} /></div>
              <div className="grid gap-4 md:grid-cols-3">
                <div><label className="block text-sm font-semibold text-[#434655]">OG Title</label><input className="mt-2 h-10 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm" value={ogTitle} onChange={e => setOgTitle(e.target.value)} /></div>
                <div><label className="block text-sm font-semibold text-[#434655]">OG Image</label><input className="mt-2 h-10 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm" placeholder="URL hinh anh" value={ogImage} onChange={e => setOgImage(e.target.value)} /></div>
                <div><label className="block text-sm font-semibold text-[#434655]">OG Type</label><select className="mt-2 h-10 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm" value={ogType} onChange={e => setOgType(e.target.value)}><option value="website">website</option><option value="article">article</option></select></div>
              </div>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <div className="flex items-center gap-2"><Globe className="h-5 w-5 text-[#004ac6]" /><h2 className="font-bold text-[#0b1c30]">Sitemap</h2></div>
              <p className="mt-2 text-sm text-[#57657a]">Tu dong tao sitemap.xml cho SEO</p>
              <div className="mt-4 flex items-center gap-2 text-sm"><ShieldCheck className="h-4 w-4 text-[#006a61]" /><span className="text-[#006a61]">Dang hoat dong</span></div>
            </div>
            <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <div className="flex items-center gap-2"><Search className="h-5 w-5 text-[#004ac6]" /><h2 className="font-bold text-[#0b1c30]">SEO Check</h2></div>
              <p className="mt-2 text-sm text-[#57657a]">Kiem tra SEO tu dong cho cac trang</p>
              <button onClick={() => showToast('Dang kiem tra SEO...')} className="mt-4 rounded-md bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white">Chay kiem tra</button>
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
