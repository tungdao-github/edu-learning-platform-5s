"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getReviews, createReview } from "@/lib/data-source"

const starDist = [
  { stars: "5 Stars", pct: 82 },
  { stars: "4 Stars", pct: 12 },
  { stars: "3 Stars", pct: 4 },
  { stars: "2 Stars", pct: 1 },
  { stars: "1 Star", pct: 1 },
]

export default function ReviewClient({ courseId }: { courseId?: number }) {
  const [userRating, setUserRating] = useState(0)
  const [userText, setUserText] = useState("")
  const [filter, setFilter] = useState("Most Recent")
  const [reviews, setReviews] = useState<any[]>([])
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getReviews(courseId ?? 1)
      if (r.succeeded) setReviews(r.response ?? [])
      setLoading(false)
    })()
  }, [courseId])

  const handleSubmit = async () => {
    if (userRating === 0) { showToast('Vui long chon so sao'); return }
    const r = await createReview(courseId ?? 1, userRating, userText)
    if (r.succeeded) {
      showToast('Da gui danh gia!')
      setUserRating(0)
      setUserText("")
    }
  }

  const sorted = [...reviews].sort((a, b) => {
    if (filter === "Highest Rated") return (b.rating || 0) - (a.rating || 0)
    if (filter === "Lowest Rated") return (a.rating || 0) - (b.rating || 0)
    return new Date(b.createdDate || 0).getTime() - new Date(a.createdDate || 0).getTime()
  })

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length).toFixed(1) : "0"

  return (
    <LmsShell>
      <div className="mx-auto max-w-5xl py-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <header className="mb-8 border-b border-[#c3c6d7] pb-6">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#004ac6]">Course Reviews</p>
          <h1 className="text-3xl font-bold text-[#0b1c30]">Student Evaluations</h1>
          <p className="mt-2 text-[#434655]">Student evaluations, qualitative feedback, and performance metrics</p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-[#c3c6d7] bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-[#0b1c30]">Course Rating</h2>
              <div className="mb-6 flex items-center gap-4">
                <span className="text-5xl font-bold text-[#0b1c30]">{avgRating}</span>
                <div>
                  <div className="flex text-[#2563eb]">{[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-lg">{i < Math.round(Number(avgRating)) ? "star" : "star_half"}</span>)}</div>
                  <span className="text-xs text-[#434655]">Based on {reviews.length} reviews</span>
                </div>
              </div>
              <div className="mb-6 space-y-2">
                {starDist.map((d) => (
                  <div key={d.stars} className="flex items-center gap-2">
                    <span className="w-12 text-right text-xs text-[#434655]">{d.stars}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#d3e4fe]"><div className="h-full rounded-full bg-[#2563eb]" style={{ width: `${d.pct}%` }} /></div>
                    <span className="w-8 text-xs text-[#434655]">{d.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#c3c6d7] bg-[#e5eeff] p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-bold text-[#0b1c30]">Submit Evaluation</h3>
              <div className="mb-4">
                <label className="mb-2 block text-xs text-[#434655]">Overall Rating</label>
                <div className="flex gap-1 text-[#737686]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} onClick={() => setUserRating(star)} className={`material-symbols-outlined text-2xl transition-colors ${star <= userRating ? "text-[#2563eb]" : ""}`}>star</button>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <label className="mb-2 block text-xs text-[#434655]">Qualitative Feedback</label>
                <textarea className="min-h-[100px] w-full resize-none rounded border border-[#c3c6d7] bg-white p-3 text-sm focus:border-[#004ac6] focus:outline-none" placeholder="Detail your experience..." value={userText} onChange={e => setUserText(e.target.value)} />
              </div>
              <button onClick={handleSubmit} className="w-full rounded bg-[#004ac6] px-4 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90">Submit Evaluation</button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <h3 className="text-sm font-bold text-[#0b1c30]">Student Evaluations ({reviews.length})</h3>
              <div className="flex gap-2">
                {["Most Recent", "Highest Rated", "Lowest Rated"].map((f) => (
                  <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-1.5 text-xs font-medium ${filter === f ? "bg-[#004ac6] text-white" : "bg-[#e6e8ea] text-[#434655] hover:bg-[#e0e3e5]"}`}>{f}</button>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-8 text-[#434655]">Dang tai...</div>
              ) : sorted.length === 0 ? (
                <div className="text-center py-8 text-[#434655]">Chua co danh gia nao</div>
              ) : sorted.map((r: any) => (
                <article key={r.id || r.studentName} className="rounded-lg border border-[#c3c6d7] bg-white p-6 shadow-sm">
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5e6e85] text-sm font-bold text-white">
                        {r.studentName?.split(" ").map((n: string) => n[0]).join("").slice(0, 2) || "??"}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-[#0b1c30]">{r.studentName || "Hoc vien"}</h4>
                          <span className="flex items-center gap-1 rounded-full bg-[#e5eeff] px-2 py-0.5 text-[10px] text-[#565e74]"><span className="material-symbols-outlined text-[12px]">verified</span> Verified</span>
                        </div>
                        <span className="text-xs text-[#434655]">{r.createdDate || "—"}</span>
                      </div>
                    </div>
                    <div className="flex text-[#2563eb]">{[...Array(5)].map((_, i) => <span key={i} className={`material-symbols-outlined text-sm ${i < (r.rating || 0) ? "" : "opacity-30"}`}>star</span>)}</div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#434655]">{r.reviewText || ""}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
