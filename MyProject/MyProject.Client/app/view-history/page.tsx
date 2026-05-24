"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import LmsShell from "@/components/lms/lms-shell"
import { getViewHistory } from "@/lib/data-source"

type FilterKey = "today" | "week" | "month" | "all"

const filters: { key: FilterKey; label: string }[] = [
  { key: "today", label: "Hom nay" },
  { key: "week", label: "Tuan nay" },
  { key: "month", label: "Thang nay" },
  { key: "all", label: "Tat ca" },
]

export default function ViewHistoryPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all")
  const [history, setHistory] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getViewHistory()
      if (r.succeeded) setHistory(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  const filteredHistory = activeFilter === "all" ? history : history
  const sortedHistory = [...filteredHistory].sort((a: any, b: any) => (b.lastView || '').localeCompare(a.lastView || ''))

  const handleClearHistory = () => setHistory([])

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Lich su xem</p>
            <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Khoa hoc da xem</h1>
            <p className="mt-3 text-[#57657a]">{history.length} khoa hoc da duoc xem</p>
          </div>
          {history.length > 0 && (
            <button onClick={handleClearHistory} className="inline-flex h-10 items-center gap-2 rounded-md border border-[#ba1a1a] px-4 text-sm font-semibold text-[#ba1a1a] hover:bg-[#ffdad6]">
              <span className="material-symbols-outlined text-lg">delete_sweep</span> Xoa lich su
            </button>
          )}
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map(f => (
            <button key={f.key} onClick={() => setActiveFilter(f.key)} className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${activeFilter === f.key ? "bg-[#004ac6] text-white" : "border border-[#c3c6d7] text-[#434655] hover:bg-[#f2f4f6]"}`}>
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-20 text-center text-[#57657a]">Dang tai...</div>
        ) : sortedHistory.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {sortedHistory.map((entry: any) => (
              <div key={entry.id} className="overflow-hidden rounded-lg border border-[#d6dce6] bg-white shadow-sm">
                <Link href={`/courses`}>
                  <div className="h-44 w-full bg-gradient-to-br from-[#d3e4fe] to-[#e6e8ea]" />
                </Link>
                <div className="p-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded bg-[#dbe1ff] px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-[#003ea8]">{entry.category}</span>
                    <span className="text-xs text-[#737686]">{entry.lastView}</span>
                  </div>
                  <Link href={`/courses`} className="text-lg font-bold leading-6 text-[#191c1e] hover:text-[#004ac6]">{entry.title}</Link>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-[#57657a]"><span>Tien do: {entry.progress}%</span></div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#e0e3e5]">
                      <div className="h-full rounded-full bg-[#004ac6] transition-all" style={{ width: `${entry.progress}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-[#d6dce6] bg-white py-20 text-center">
            <span className="material-symbols-outlined text-5xl text-[#c3c6d7]">history</span>
            <p className="mt-4 text-lg font-semibold text-[#57657a]">Chua co khoa hoc nao duoc xem</p>
            <Link href="/courses" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#004ac6] hover:underline">Kham pha khoa hoc ngay <span className="material-symbols-outlined text-base">arrow_forward</span></Link>
          </div>
        )}
      </section>
    </LmsShell>
  )
}
