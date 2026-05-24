"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getResources } from "@/lib/data-source"

export default function ResourcesPage() {
  const [search, setSearch] = useState("")
  const [resources, setResources] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getResources()
      if (r.succeeded) setResources(r.response ?? [])
      setLoading(false)
    })()
  }, [])

  const featured = resources[0]

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 border-b border-[#c3c6d7] pb-6 md:flex-row md:items-end">
          <div>
            <h1 className="text-3xl font-bold text-[#0b1c30]">Resource Library</h1>
            <p className="mt-1 max-w-2xl text-[#434655]">Access curated academic materials, research papers, and institutional assets across disciplines.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 rounded-lg border border-[#c3c6d7] bg-white px-4 py-2 text-sm text-[#0b1c30] transition-colors hover:bg-[#e5eeff]">
              <span className="material-symbols-outlined text-sm">filter_list</span> Filters
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-[#c3c6d7] bg-white px-4 py-2 text-sm text-[#0b1c30] transition-colors hover:bg-[#e5eeff]">
              <span className="material-symbols-outlined text-sm">sort</span> Sort: Newest
            </button>
          </div>
        </div>

        <div className="mb-6 w-full">
          <div className="relative mx-auto max-w-xl">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#737686]">search</span>
            <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-full border border-[#c3c6d7] bg-white py-2.5 pl-12 pr-4 text-sm focus:border-[#004ac6] focus:outline-none" placeholder="Search resources, topics, or authors..." />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="hidden space-y-6 lg:col-span-3 lg:block">
            <div className="rounded-xl border border-[#c3c6d7] bg-white p-5 shadow-sm">
              <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-[#0b1c30]">Category</h3>
              <ul className="space-y-2 text-sm text-[#434655]">
                {['Lap trinh', 'Data Science', 'Thiet ke', 'Marketing'].map((c) => (
                  <li key={c}><label className="flex cursor-pointer items-center gap-2 hover:text-[#004ac6]"><input type="checkbox" className="rounded border-[#737686] text-[#004ac6]" /> {c}</label></li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#c3c6d7] bg-white p-5 shadow-sm">
              <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-[#0b1c30]">Format</h3>
              <ul className="space-y-2 text-sm text-[#434655]">
                {["PDF", "DOC", "ZIP", "PPT"].map((f) => (
                  <li key={f}><label className="flex cursor-pointer items-center gap-2 hover:text-[#004ac6]"><input type="checkbox" className="rounded border-[#737686] text-[#004ac6]" /> {f}</label></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-9">
            {loading ? (
              <div className="col-span-2 py-12 text-center text-[#434655]">Dang tai...</div>
            ) : !featured ? (
              <div className="col-span-2 py-12 text-center text-[#434655]">Khong co tai lieu</div>
            ) : (
              <>
                <div className="flex flex-col overflow-hidden rounded-xl border border-[#c3c6d7] bg-white shadow-sm transition-shadow hover:shadow-md md:col-span-2 sm:flex-row">
                  <div className="flex h-48 items-center justify-center bg-gradient-to-br from-[#004ac6]/20 to-[#006a61]/20 sm:h-auto sm:w-2/5">
                    <span className="text-2xl font-bold text-[#004ac6]">{featured.type}</span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="mb-2 flex items-start justify-between">
                        <h2 className="text-lg font-semibold text-[#0b1c30] transition-colors group-hover:text-[#004ac6]">{featured.title}</h2>
                        <button className="text-[#737686] transition-colors hover:text-[#004ac6]"><span className="material-symbols-outlined">bookmark_add</span></button>
                      </div>
                      <p className="mb-4 text-sm text-[#434655]">A comprehensive guide covering modern architectures, optimization techniques, and real-world deployment strategies.</p>
                      <div className="flex items-center gap-3 text-xs text-[#434655]">
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">download</span> {featured.downloads?.toLocaleString() || 0} downloads</span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#c3c6d7] pt-4">
                      <span className="text-xs text-[#737686]">{featured.type} &middot; {featured.size}</span>
                      <div className="flex gap-2">
                        <button className="rounded-lg px-4 py-2 text-sm font-semibold text-[#004ac6] transition-colors hover:bg-[#004ac6]/5">View</button>
                        <button className="flex items-center gap-2 rounded-lg bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#003ea8]"><span className="material-symbols-outlined text-[16px]">download</span> Download</button>
                      </div>
                    </div>
                  </div>
                </div>

                {resources.slice(1).map((res) => (
                  <div key={res.id} className="group flex flex-col overflow-hidden rounded-xl border border-[#c3c6d7] bg-white shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex h-40 items-center justify-center bg-gradient-to-br from-[#e6e8ea] to-[#d3e4fe]">
                      <span className="material-symbols-outlined text-6xl text-[#c3c6d7] opacity-50">description</span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="mb-2 text-base font-semibold text-[#0b1c30] transition-colors group-hover:text-[#004ac6]">{res.title}</h3>
                      <p className="mb-4 line-clamp-2 text-sm text-[#434655]">An analysis of {res.type?.toLowerCase()} in modern academic and professional contexts.</p>
                      <div className="mt-auto">
                        <div className="mb-3 flex items-center gap-2 text-xs text-[#434655]">
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[12px]">download</span> {res.downloads?.toLocaleString() || 0} downloads</span>
                        </div>
                        <div className="flex items-center justify-between border-t border-[#c3c6d7] pt-3">
                          <span className="text-xs text-[#737686]">{res.type} &middot; {res.size}</span>
                          <button className="rounded-full p-2 text-[#004ac6] transition-colors hover:bg-[#004ac6]/5"><span className="material-symbols-outlined">download</span></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
