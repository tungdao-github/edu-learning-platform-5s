"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getCourses, createEnrollment } from "@/lib/data-source"
import type { CourseViewModel } from "@/lib/data-source"

export default function EnrollClient() {
  const [step, setStep] = useState(1)
  const totalSteps = 3
  const [course, setCourse] = useState<CourseViewModel | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', degree: '', gradYear: '', paymentPlan: 'full', cardName: '', cardNumber: '', cardExpiry: '', cardCvc: '' })

  useEffect(() => {
    getCourses().then(r => { if (r.succeeded && r.response && r.response.length > 0) setCourse(r.response[0]) })
  }, [])

  const setField = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }))

  const handleSubmit = async () => {
    setSubmitting(true)
    const result = await createEnrollment(course?.id ?? 0, 'student-1')
    if (result.succeeded) {
      setDone(true)
    } else {
      alert(result.error?.message || 'Dang ky that bai')
    }
    setSubmitting(false)
  }

  const steps = ["Personal Info", "Education", "Payment"]

  if (done) return <LmsShell><div className="mx-auto max-w-3xl py-8 text-center"><div className="rounded-lg bg-white p-10 shadow-sm border border-[#d6dce6]"><h2 className="text-2xl font-bold text-[#006a61]">Dang ky thanh cong!</h2><p className="mt-3 text-[#57657a]">Chuc mung ban da dang ky khoa hoc thanh cong.</p></div></div></LmsShell>
  if (!course) return <LmsShell><div className="mx-auto max-w-3xl py-8 text-center text-[#57657a]">Loading...</div></LmsShell>

  return (
    <LmsShell>
      <div className="mx-auto max-w-3xl py-8">
        <div className="mb-6 rounded-r-lg border-b border-r border-[#c3c6d7] border-l-4 border-l-[#004ac6] bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-xl font-bold text-[#0b1c30]">{course.title}</h1>
              <p className="mt-1 text-sm text-[#434655]">Cohort: Fall 2024 &middot; Full-Time</p>
            </div>
            <span className="material-symbols-outlined text-[32px] text-[#004ac6]">school</span>
          </div>
        </div>

        <div className="rounded-lg border border-[#c3c6d7] bg-white p-6 md:p-8">
          <div className="relative mb-8 px-4 md:px-12">
            <div className="absolute left-10 right-10 top-4 z-0 h-[2px] bg-[#c3c6d7]" />
            <div className="absolute left-10 top-4 z-0 h-[2px] bg-[#004ac6] transition-all duration-300" style={{ width: `${((step - 1) / (totalSteps - 1)) * 80}%` }} />
            <div className="relative z-10 flex justify-between">
              {steps.map((s, i) => (
                <div key={s} className="flex flex-col items-center gap-1">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors ${i + 1 <= step ? "border-[#004ac6] text-[#004ac6]" : "border-[#c3c6d7] text-[#434655]"}`}>{i + 1}</div>
                  <span className={`absolute -bottom-6 whitespace-nowrap text-xs font-medium ${i + 1 <= step ? "text-[#004ac6]" : "text-[#434655]"}`}>{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="min-h-[280px]">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="mb-4 border-b border-[#c3c6d7] pb-2 text-xl font-bold text-[#0b1c30]">Personal Information</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div><label className="mb-1 block text-sm text-[#0b1c30]">First Name</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2.5 text-sm focus:border-[#004ac6] focus:outline-none" placeholder="Jane" value={form.firstName} onChange={e => setField('firstName', e.target.value)} /></div>
                  <div><label className="mb-1 block text-sm text-[#0b1c30]">Last Name</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2.5 text-sm focus:border-[#004ac6] focus:outline-none" placeholder="Doe" value={form.lastName} onChange={e => setField('lastName', e.target.value)} /></div>
                </div>
                <div><label className="mb-1 block text-sm text-[#0b1c30]">Email Address</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2.5 text-sm focus:border-[#004ac6] focus:outline-none" placeholder="jane.doe@example.com" type="email" value={form.email} onChange={e => setField('email', e.target.value)} /></div>
                <div><label className="mb-1 block text-sm text-[#0b1c30]">Phone Number</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2.5 text-sm focus:border-[#004ac6] focus:outline-none" placeholder="+1 (555) 000-0000" type="tel" value={form.phone} onChange={e => setField('phone', e.target.value)} /></div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <h2 className="mb-4 border-b border-[#c3c6d7] pb-2 text-xl font-bold text-[#0b1c30]">Educational Background</h2>
                <div><label className="mb-1 block text-sm text-[#0b1c30]">Highest Degree Institution</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2.5 text-sm focus:border-[#004ac6] focus:outline-none" placeholder="e.g. University of Science" value={form.degree} onChange={e => setField('degree', e.target.value)} /></div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div><label className="mb-1 block text-sm text-[#0b1c30]">Degree Type</label>
                    <select className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2.5 text-sm focus:border-[#004ac6] focus:outline-none" value={form.degree} onChange={e => setField('degree', e.target.value)}><option>Select a degree</option><option>Bachelor's Degree</option><option>Master's Degree</option><option>Doctorate (Ph.D.)</option></select>
                  </div>
                  <div><label className="mb-1 block text-sm text-[#0b1c30]">Graduation Year</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2.5 text-sm focus:border-[#004ac6] focus:outline-none" placeholder="YYYY" type="number" value={form.gradYear} onChange={e => setField('gradYear', e.target.value)} /></div>
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-4">
                <h2 className="mb-4 border-b border-[#c3c6d7] pb-2 text-xl font-bold text-[#0b1c30]">Payment Details</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {[
                    { label: "Pay in Full", desc: "One-time payment of $12,500", key: 'full' },
                    { label: "Installment Plan", desc: "3 payments of $4,300", key: 'install' },
                  ].map((p) => (
                    <label key={p.key} className="flex cursor-pointer items-center justify-between rounded border border-[#c3c6d7] bg-[#f8f9ff] p-4 transition-all has-[:checked]:border-[#004ac6] has-[:checked]:bg-[#004ac6]/5">
                      <div><p className="text-sm font-bold text-[#0b1c30]">{p.label}</p><p className="text-xs text-[#434655]">{p.desc}</p></div>
                      <input type="radio" name="payment" checked={form.paymentPlan === p.key} onChange={() => setField('paymentPlan', p.key)} className="text-[#004ac6]" />
                    </label>
                  ))}
                </div>
                <div className="space-y-3 rounded border border-[#c3c6d7] bg-[#f8f9ff] p-4">
                  <p className="text-sm font-bold text-[#0b1c30]">Credit Card</p>
                  <div><label className="mb-1 block text-xs text-[#434655]">Name on Card</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm" placeholder="Jane Doe" value={form.cardName} onChange={e => setField('cardName', e.target.value)} /></div>
                  <div><label className="mb-1 block text-xs text-[#434655]">Card Number</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm" placeholder="0000 0000 0000 0000" value={form.cardNumber} onChange={e => setField('cardNumber', e.target.value)} /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="mb-1 block text-xs text-[#434655]">Expiry Date</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm" placeholder="MM/YY" value={form.cardExpiry} onChange={e => setField('cardExpiry', e.target.value)} /></div>
                    <div><label className="mb-1 block text-xs text-[#434655]">CVC</label><input className="w-full rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm" placeholder="123" value={form.cardCvc} onChange={e => setField('cardCvc', e.target.value)} /></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#c3c6d7] pt-4">
            {step > 1 && <button onClick={() => setStep(step - 1)} className="rounded border border-[#004ac6] px-5 py-2 text-sm text-[#004ac6] hover:bg-[#004ac6]/5">Back</button>}
            {step < totalSteps ? (
              <button onClick={() => setStep(step + 1)} className="rounded bg-[#004ac6] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#004ac6]/90">Continue to {steps[step]}</button>
            ) : (
              <button onClick={handleSubmit} disabled={submitting} className="rounded bg-[#004ac6] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#004ac6]/90 disabled:opacity-60">
                {submitting ? 'Dang xu ly...' : 'Confirm Enrollment'}
              </button>
            )}
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
