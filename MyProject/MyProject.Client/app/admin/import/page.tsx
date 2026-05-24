"use client"

import { useState, useEffect } from "react"
import { Download, FileSpreadsheet, Upload } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getImportTemplates, importFile } from "@/lib/data-source"

export default function AdminImportPage() {
  const [templates, setTemplates] = useState<any[]>([])
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      const r = await getImportTemplates()
      if (r.succeeded) setTemplates(r.response ?? [])
    })()
  }, [])

  const handleImport = () => showToast('Tinh nang import dang phat trien')

  return (
    <LmsShell>
      <section className="mx-auto max-w-4xl px-4 py-10 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8"><p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Import</p><h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Import & Export du lieu</h1></div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="font-bold text-[#0b1c30]">Import</h2>
            <p className="mt-2 text-sm text-[#57657a]">Chon file Excel/CSV de import du lieu.</p>
            <div onClick={handleImport} className="mt-4 grid place-items-center rounded-lg border-2 border-dashed border-[#c3c6d7] bg-[#f7f9fb] px-6 py-10 cursor-pointer hover:border-[#004ac6]">
              <Upload className="h-10 w-10 text-[#737686]" />
              <p className="mt-3 text-sm font-semibold text-[#434655]">Ke tha file vao day</p>
              <p className="text-xs text-[#737686]">hoac click de chon file (.xlsx, .csv)</p>
            </div>
            <div className="mt-4 space-y-2">
              {templates.map((t: any) => (
                <label key={t.name} className="flex items-center gap-3 rounded-md border border-[#e0e3e5] p-3 text-sm cursor-pointer hover:bg-[#f7f9fb]">
                  <input type="checkbox" className="rounded border-[#c3c6d7] text-[#004ac6]" />
                  <FileSpreadsheet className="h-5 w-5 text-[#006a61]" />
                  <div><div className="font-semibold">{t.name}</div><div className="text-xs text-[#57657a]">{t.fields}</div></div>
                </label>
              ))}
            </div>
            <button onClick={handleImport} className="mt-4 h-10 w-full rounded-md bg-[#004ac6] font-semibold text-white">Import du lieu</button>
          </div>
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="font-bold text-[#0b1c30]">Export</h2>
            <p className="mt-2 text-sm text-[#57657a]">Xuat du lieu ra file Excel/CSV.</p>
            <div className="mt-4 space-y-3">
              {["Xuat danh sach khoa hoc", "Xuat danh sach nguoi dung", "Xuat bao cao doanh thu", "Xuat danh sach don hang"].map(item => (
                <div key={item} className="flex items-center justify-between rounded-md border border-[#e0e3e5] p-3 text-sm">
                  <span className="text-[#434655]">{item}</span>
                  <div className="flex gap-2">
                    <button onClick={handleImport} className="flex items-center gap-1 rounded bg-[#004ac6] px-2.5 py-1 text-xs font-semibold text-white"><Download className="h-3 w-3" /> Excel</button>
                    <button onClick={handleImport} className="flex items-center gap-1 rounded border border-[#c3c6d7] px-2.5 py-1 text-xs font-semibold text-[#434655]"><Download className="h-3 w-3" /> CSV</button>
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
