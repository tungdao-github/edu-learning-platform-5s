"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getBrandingConfig, saveBrandingConfig } from "@/lib/data-source"

const colorPresets = ["#004ac6", "#2563eb", "#006a61", "#784b00", "#ba1a1a"]

export default function BrandingPage() {
  const [primaryColor, setPrimaryColor] = useState("#004ac6")
  const [theme, setTheme] = useState("light")
  const [density, setDensity] = useState("standard")
  const [toast, setToast] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      const r = await getBrandingConfig()
      if (r.succeeded && r.response) {
        if (r.response.primary) setPrimaryColor(r.response.primary)
      }
    })()
  }, [])

  const handleSave = async () => {
    setSaving(true)
    const r = await saveBrandingConfig({ primary: primaryColor, theme, density })
    if (r.succeeded) showToast('Da luu thay doi!')
    setSaving(false)
  }

  const handleDiscard = () => {
    setPrimaryColor("#004ac6")
    setTheme("light")
    setDensity("standard")
    showToast('Da huy thay doi')
  }

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Branding & Customization</h1>
            <p className="text-sm text-[#434655]">Manage your platform visual identity</p>
          </div>
          <div className="flex gap-3">
            <button onClick={handleDiscard} className="rounded-lg border border-[#c3c6d7] px-4 py-2 text-sm text-[#434655] hover:bg-[#e5eeff]">Discard Changes</button>
            <button onClick={handleSave} disabled={saving} className="rounded-lg bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003ea8] disabled:opacity-60">{saving ? 'Saving...' : 'Save Branding Changes'}</button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
              <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Brand Identity</h3>
              <div className="space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#434655]">Primary Logo</label>
                  <div className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-[#c3c6d7] bg-[#f8f9ff] p-8 text-center transition-colors hover:border-[#004ac6] hover:bg-[#e5eeff]">
                    <div>
                      <span className="material-symbols-outlined text-3xl text-[#737686]">cloud_upload</span>
                      <p className="mt-2 text-sm text-[#434655]">Drag & drop or click to upload</p>
                      <p className="text-xs text-[#737686]">SVG, PNG, JPG (max 2MB)</p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#434655]">Favicon</label>
                    <div className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-[#c3c6d7] bg-[#f8f9ff] transition-colors hover:border-[#004ac6]">
                      <span className="material-symbols-outlined text-[#737686]">image</span>
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#434655]">Preview</label>
                    <div className="flex h-24 w-24 items-center justify-center rounded-lg border border-[#c3c6d7] bg-[#004ac6] text-2xl font-bold text-white">AI</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
              <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Typography</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#434655]">Heading Font</label>
                  <select className="w-full rounded-lg border border-[#c3c6d7] bg-white p-2.5 text-sm">
                    <option>Inter</option><option>Roboto</option><option>Open Sans</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#434655]">Body Font</label>
                  <select className="w-full rounded-lg border border-[#c3c6d7] bg-white p-2.5 text-sm">
                    <option>Inter</option><option>Roboto</option><option>Open Sans</option>
                  </select>
                </div>
              </div>
              <div className="mt-4 rounded-lg bg-[#e5eeff] p-4">
                <p className="text-lg font-bold">The quick brown fox</p>
                <p className="mt-1 text-sm">jumps over the lazy dog. 1234567890</p>
              </div>
            </div>

            <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
              <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Border Radius & Spacing</h3>
              <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-[#434655]">Border Radius</label>
                <div className="flex gap-2">
                  {["None", "Small", "Medium", "Large", "Full"].map((r) => (
                    <button key={r} className={`rounded-lg border px-4 py-2 text-sm ${r === "Medium" ? "border-[#004ac6] bg-[#004ac6]/10 text-[#004ac6]" : "border-[#c3c6d7] text-[#434655] hover:bg-[#e5eeff]"}`}>{r}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[#434655]">Spacing Density</label>
                <div className="flex gap-4">
                  {["Compact", "Standard", "Relaxed"].map((d) => (
                    <label key={d} className="flex items-center gap-2">
                      <input type="radio" name="density" checked={density === d.toLowerCase()} onChange={() => setDensity(d.toLowerCase())} className="text-[#004ac6]" />
                      <span className="text-sm">{d}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="sticky top-6 space-y-6">
              <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
                <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Theme Settings</h3>
                <div className="mb-4">
                  <label className="mb-2 block text-sm font-medium text-[#434655]">Theme Mode</label>
                  <div className="flex gap-2">
                    {["light", "dark", "system"].map((t) => (
                      <button key={t} onClick={() => setTheme(t)} className={`flex-1 rounded-lg border px-3 py-2 text-sm capitalize ${theme === t ? "border-[#004ac6] bg-[#004ac6]/10 text-[#004ac6]" : "border-[#c3c6d7] text-[#434655] hover:bg-[#e5eeff]"}`}>{t}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#434655]">Primary Color</label>
                  <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="h-10 w-full cursor-pointer rounded-lg border border-[#c3c6d7]" />
                  <div className="mt-2 flex gap-2">
                    {colorPresets.map((c) => (
                      <button key={c} onClick={() => setPrimaryColor(c)} className="h-8 w-8 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
                <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Preview</h3>
                <div className="space-y-3">
                  <button className="w-full rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ backgroundColor: primaryColor }}>Primary Button</button>
                  <div className="flex items-center gap-2 rounded-lg bg-[#e5eeff] p-3">
                    <span className="material-symbols-outlined" style={{ color: primaryColor }}>dashboard</span>
                    <span className="text-sm font-medium" style={{ color: primaryColor }}>Active Nav Item</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
