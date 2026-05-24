"use client"

import { useState } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { updateUserProfile } from "@/lib/data-source"

const tabs = ["General Information", "Academic Credentials", "My Courses"]

export default function InstructorProfilePage() {
  const [activeTab, setActiveTab] = useState("General Information")
  const [bio, setBio] = useState("Dr. Sarah Miller is a Senior Instructor specializing in Cognitive Psychology and Human-Computer Interaction. With over 15 years of academic experience, she has pioneered innovative teaching methodologies that integrate digital tools to enhance student engagement and knowledge retention.")
  const [interests, setInterests] = useState(["Cognitive Load Theory", "EdTech Evaluation", "HCI in Learning"])
  const [newInterest, setNewInterest] = useState("")
  const [publicView, setPublicView] = useState(true)
  const [toast, setToast] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  const handleSave = async () => {
    setSaving(true)
    const r = await updateUserProfile('instructor-1', { bio, interests })
    if (r.succeeded) showToast('Da luu thay doi!')
    setSaving(false)
  }

  const handleCancel = () => {
    setBio("")
    showToast('Da huy thay doi')
  }

  const handleAddInterest = () => {
    if (newInterest.trim() && !interests.includes(newInterest.trim())) {
      setInterests(prev => [...prev, newInterest.trim()])
      setNewInterest("")
    }
  }

  const handleRemoveInterest = (interest: string) => {
    setInterests(prev => prev.filter(i => i !== interest))
  }

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-8 flex flex-col items-start gap-6 rounded-xl border border-[#c3c6d7] bg-white p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.04)] md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-6">
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-[#e5eeff] shadow-sm md:h-32 md:w-32">
              <div className="flex h-full w-full items-center justify-center bg-[#004ac6] text-3xl font-bold text-white">SM</div>
              <button onClick={() => showToast('Tinh nang dang phat trien')} className="absolute bottom-0 left-0 flex w-full items-center justify-center bg-[#213145]/80 py-1 text-white transition-colors hover:bg-[#213145]">
                <span className="material-symbols-outlined text-[16px]">photo_camera</span>
              </button>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#0b1c30]">Dr. Sarah Miller</h1>
              <p className="mt-1 text-base text-[#46566c]">Senior Instructor & Researcher</p>
              <p className="mt-1 flex items-center gap-1 text-sm text-[#434655]">
                <span className="material-symbols-outlined text-[18px]">account_balance</span>
                EduPrecision Academy
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col items-center gap-4 md:w-auto md:flex-row">
            <div className="flex items-center gap-3 rounded-lg border border-[#c3c6d7] bg-[#e5eeff] p-2">
              <span className="pl-2 text-sm text-[#434655]">Public View</span>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" className="peer sr-only" checked={publicView} onChange={() => setPublicView(!publicView)} />
                <div className="peer h-6 w-11 rounded-full bg-[#d3e4fe] after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-[#c3c6d7] after:bg-white after:transition-all peer-checked:bg-[#2563eb] peer-checked:after:translate-x-full" />
              </label>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="flex gap-6 overflow-x-auto border-b border-[#c3c6d7]">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`whitespace-nowrap pb-3 text-sm font-medium transition-colors ${activeTab === tab ? "border-b-2 border-[#004ac6] font-bold text-[#004ac6]" : "text-[#434655] hover:text-[#0b1c30]"}`}>{tab}</button>
              ))}
            </div>

            <div className="rounded-xl border border-[#c3c6d7] bg-white p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]">
              <h3 className="mb-6 border-b border-[#c3c6d7] pb-4 text-xl font-semibold text-[#0b1c30]">Professional Overview</h3>
              <div className="space-y-6">
                <div>
                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#46566c]">Professional Bio</label>
                  <textarea className="min-h-[150px] w-full resize-y rounded-lg border border-[#c3c6d7] bg-[#f8f9ff] p-4 text-sm transition-colors focus:border-[#2563eb] focus:outline-none" placeholder="Enter your professional biography..." value={bio} onChange={e => setBio(e.target.value)} />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#46566c]">Research Interests</label>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {interests.map((interest) => (
                      <span key={interest} className="flex items-center gap-1 rounded border border-[#c3c6d7] bg-[#e6e8ea] px-3 py-1.5 text-xs text-[#434655]">
                        {interest}
                        <button onClick={() => handleRemoveInterest(interest)} className="transition-colors hover:text-[#ba1a1a]">
                          <span className="material-symbols-outlined text-[14px]">close</span>
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input className="flex-1 rounded-lg border border-[#c3c6d7] bg-[#f8f9ff] p-2 text-sm focus:border-[#2563eb] focus:outline-none" placeholder="Add interest..." value={newInterest} onChange={e => setNewInterest(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddInterest()} />
                    <button onClick={handleAddInterest} className="rounded-lg border border-[#c3c6d7] bg-[#e5eeff] px-4 text-sm transition-colors hover:bg-[#d3e4fe]">Add</button>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button onClick={handleCancel} className="rounded-lg border border-[#c3c6d7] px-6 py-2 text-sm transition-colors hover:bg-[#e5eeff]">Cancel</button>
                  <button onClick={handleSave} disabled={saving} className="rounded-lg bg-[#004ac6] px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-[#003ea8] disabled:opacity-60">{saving ? 'Dang luu...' : 'Save Changes'}</button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-xl border border-[#c3c6d7] bg-[#e5eeff] p-6">
                <div>
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d3e4fe] text-[#46566c]"><span className="material-symbols-outlined">school</span></div>
                    <span className="flex items-center gap-1 rounded bg-[#dbe1ff] px-2 py-1 text-xs text-[#003ea8]"><span className="material-symbols-outlined text-[12px]">verified</span> Verified</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#0b1c30]">Ph.D. in Cognitive Psychology</h4>
                  <p className="mt-1 text-sm text-[#434655]">Stanford University &bull; 2015</p>
                </div>
                <button onClick={() => showToast('Tinh nang dang phat trien')} className="mt-4 flex w-fit items-center gap-1 text-sm text-[#004ac6] hover:underline">
                  View Details <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
              <div onClick={() => showToast('Tinh nang dang phat trien')} className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-[#c3c6d7] bg-[#e5eeff] p-6 text-center transition-colors hover:bg-[#d3e4fe]">
                <div>
                  <span className="material-symbols-outlined text-3xl text-[#737686]">add_circle</span>
                  <p className="mt-2 text-sm font-bold text-[#434655]">Add Credential</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-[#c3c6d7] bg-white p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]">
              <h3 className="mb-4 flex items-center gap-2 border-b border-[#c3c6d7] pb-3 text-sm font-bold text-[#0b1c30]">
                <span className="material-symbols-outlined text-[#46566c]">bar_chart</span>
                Impact Metrics
              </h3>
              <ul className="space-y-4">
                {[{ icon: "group", label: "Students Taught", value: "4,520" }, { icon: "star", label: "Avg. Rating", value: "4.8/5.0" }, { icon: "menu_book", label: "Publications", value: "24" }].map((m) => (
                  <li key={m.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded bg-[#e5eeff] text-[#434655]"><span className="material-symbols-outlined text-[18px]">{m.icon}</span></div>
                      <span className="text-sm text-[#434655]">{m.label}</span>
                    </div>
                    <span className="text-sm font-bold text-[#0b1c30]">{m.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
