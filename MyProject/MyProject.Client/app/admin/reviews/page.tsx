"use client"
import { useState, useEffect } from "react"
import { CheckCircle2, Search, Star, Trash2, XCircle } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getAdminReviews, approveAdminReview, hideAdminReview, deleteAdminReview } from "@/lib/data-source"

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("Tat ca")
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null)

  useEffect(() => { getAdminReviews().then(r => { if (r.succeeded) setReviews(r.response!); setLoading(false) }) }, [])

  const showToast = (msg: string, type = 'success') => { setToast({ msg, type }); setTimeout(() => setToast(null), 3000) }

  const filtered = reviews.filter(r => {
    if (search && !r.text.toLowerCase().includes(search.toLowerCase()) && !r.user.toLowerCase().includes(search.toLowerCase())) return false
    if (statusFilter !== "Tat ca" && r.status !== statusFilter) return false
    return true
  })

  const handleApprove = async (id: number) => {
    const r = await approveAdminReview(id)
    if (r.succeeded) { setReviews(p => p.map(x => x.id === id ? { ...x, status: 'Hien thi' } : x)); showToast('Da hien thi danh gia') }
  }

  const handleHide = async (id: number) => {
    const r = await hideAdminReview(id)
    if (r.succeeded) { setReviews(p => p.map(x => x.id === id ? { ...x, status: 'An' } : x)); showToast('Da an danh gia') }
  }

  const handleDelete = async (id: number) => {
    const r = await deleteAdminReview(id)
    if (r.succeeded) { setReviews(p => p.filter(x => x.id !== id)); showToast('Da xoa danh gia') }
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        {toast && <div className={`mb-4 rounded-lg px-4 py-3 text-sm font-semibold ${toast.type === 'success' ? 'bg-[#86f2e4] text-[#006a61]' : 'bg-[#ffdad6] text-[#ba1a1a]'}`}>{toast.msg}</div>}
        <div className="mb-8"><p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Danh gia</p><h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Quan ly danh gia & binh luan</h1></div>
        <div className="mb-6 flex gap-3">
          <div className="flex flex-1 items-center rounded-md border border-[#c3c6d7] bg-white px-3">
            <Search className="mr-2 h-4 w-4 text-[#737686]" /><input className="h-10 flex-1 border-0 bg-transparent text-sm focus:ring-0" placeholder="Tim kiem danh gia..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="rounded-md border border-[#c3c6d7] bg-white px-3 text-sm" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option>Tat ca</option><option>Hien thi</option><option>An</option></select>
        </div>
        <div className="space-y-4">
          {loading ? <div className="text-center py-12 text-sm text-[#737686]">Dang tai...</div> : filtered.map(r => (
            <div key={r.id} className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2"><span className="font-bold text-[#0b1c30]">{r.user}</span><span className="text-sm text-[#57657a]">| {r.courseTitle}</span></div>
                  <div className="mt-1 flex items-center gap-1">{Array.from({length:5}).map((_,i)=> <Star key={i} className={`h-4 w-4 ${i<r.rating ? "fill-[#ffb95f] text-[#ffb95f]" : "text-[#c3c6d7]"}`} />)}</div>
                  <p className="mt-2 text-sm text-[#434655]">{r.text}</p>
                  <div className="mt-2 text-xs text-[#737686]">{r.date}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${r.status==="Hien thi" ? "bg-[#86f2e4] text-[#006a61]" : "bg-[#ffdad6] text-[#ba1a1a]"}`}>{r.status==="Hien thi" ? <CheckCircle2 className="h-3 w-3"/> : <XCircle className="h-3 w-3"/>}{r.status}</span>
                  {r.status === 'An' ? (
                    <button onClick={() => handleApprove(r.id)} className="rounded p-1.5 text-[#006a61] hover:bg-[#86f2e4]/20"><CheckCircle2 className="h-4 w-4" /></button>
                  ) : (
                    <button onClick={() => handleHide(r.id)} className="rounded p-1.5 text-[#784b00] hover:bg-[#ffddb8]"><XCircle className="h-4 w-4" /></button>
                  )}
                  <button onClick={() => handleDelete(r.id)} className="rounded p-1.5 text-[#ba1a1a] hover:bg-[#ffdad6]"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </LmsShell>
  )
}
