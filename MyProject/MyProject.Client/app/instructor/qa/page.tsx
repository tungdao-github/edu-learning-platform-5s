"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getInstructorQaList, answerQuestion } from "@/lib/data-source"

export default function InstructorQAPage() {
  const [tab, setTab] = useState("All")
  const [qas, setQas] = useState<any[]>([])
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getInstructorQaList()
      if (r.succeeded) setQas(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  const filtered = qas.filter((q) => tab === "All" || (tab === "Answered" && q.answered) || (tab === "Pending" && !q.answered))

  return (
    <LmsShell>
      <div className="mx-auto max-w-5xl py-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Q&A</h1>
            <p className="text-sm text-[#434655]">Answer questions from your students</p>
          </div>
        </div>

        <div className="mb-6 flex gap-2">
          {["All", "Answered", "Pending"].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-xs font-medium ${tab === t ? "bg-[#004ac6] text-white" : "bg-[#e6e8ea] text-[#434655]"}`}>
              {t} ({t === "All" ? qas.length : t === "Answered" ? qas.filter(q => q.answered).length : qas.filter(q => !q.answered).length})
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {loading ? (
            <div className="py-8 text-center text-sm text-[#434655]">Dang tai...</div>
          ) : filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-[#434655]">Khong co cau hoi nao</div>
          ) : filtered.map((q) => (
            <div key={q.id} className="rounded-lg border border-[#c3c6d7] bg-white p-5 shadow-sm transition-all hover:border-[#004ac6]/30">
              <div className="mb-2 flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-[#0b1c30]">{q.question}</h3>
                  <p className="mt-1 text-xs text-[#434655]">
                    <span className="font-medium">{q.studentName}</span> in <span className="font-medium">{q.courseTitle}</span> &middot; {q.createdDate}
                  </p>
                </div>
                <span className={`ml-3 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium ${q.answered ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`}>{q.answered ? "Answered" : "Pending"}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#434655]">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">forum</span>{q.replies} {q.replies === 1 ? "reply" : "replies"}</span>
                <button onClick={() => showToast('Chuc nang tra loi dang phat trien')} className="ml-auto text-[#004ac6] hover:underline">Reply</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LmsShell>
  )
}
