"use client"

import { useState } from "react"
import Link from "next/link"
import { courses } from "@/lib/lms-data"
import { saveLessonNote, askQuestion, updateLessonProgress } from "@/lib/data-source"

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "qa", label: "Q&A (24)" },
  { id: "notes", label: "Notes" },
  { id: "resources", label: "Resources (3)" },
]

type TabId = (typeof tabs)[number]["id"]

const sectionIcons: Record<string, string> = {
  Video: "play_circle",
  Quiz: "assignment",
  Article: "article",
  Document: "description",
}

export default function LearningClient({ enrollmentId }: { enrollmentId?: string }) {
  const [activeTab, setActiveTab] = useState<TabId>("overview")
  const [expandedModules, setExpandedModules] = useState<Record<number, boolean>>({ 0: true, 1: true })
  const [noteText, setNoteText] = useState("")
  const [qaQuestion, setQaQuestion] = useState("")
  const [toast, setToast] = useState<string | null>(null)
  const course = courses[0]

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  const toggleModule = (idx: number) => {
    setExpandedModules((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }

  const handleSaveNote = async () => {
    if (!noteText.trim()) return
    const r = await saveLessonNote(Number(enrollmentId || 1), 1, noteText)
    if (r.succeeded) { showToast('Da luu ghi chu!'); setNoteText("") }
  }

  const handleAskQuestion = async () => {
    if (!qaQuestion.trim()) return
    const r = await askQuestion(1, 1, qaQuestion)
    if (r.succeeded) { showToast('Da gui cau hoi!'); setQaQuestion("") }
  }

  const handleVideoPlay = async () => {
    const r = await updateLessonProgress(Number(enrollmentId || 1), 1, false, 0)
    if (r.succeeded) showToast('Dang phat video...')
  }

  const handleJumpToTimestamp = (timestamp: string) => {
    showToast(`Nhay den ${timestamp}`)
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f8f9ff] text-[#0b1c30]">
      {toast && (
        <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-lg bg-[#213145] px-6 py-3 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#c3c6d7] bg-white px-6 shadow-[0px_4px_20px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-4">
          <Link
            href="/learn"
            className="group flex items-center text-[#434655] transition-colors hover:text-[#004ac6]"
          >
            <span className="material-symbols-outlined mr-1 text-[20px] transition-transform group-hover:-translate-x-1">
              arrow_back
            </span>
            <span className="text-xs font-medium uppercase tracking-wider">Back to Dashboard</span>
          </Link>
          <div className="mx-2 h-6 w-px bg-[#c3c6d7]" />
          <h1 className="hidden truncate text-lg font-semibold md:block">{course.title}</h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden items-center gap-2 md:flex">
            <span className="text-xs font-medium uppercase tracking-wider text-[#434655]">
              {course.progress}% Complete
            </span>
            <div className="h-2 w-32 overflow-hidden rounded-full bg-[#d3e4fe]">
              <div className="h-full rounded-full bg-[#006a61] transition-all" style={{ width: `${course.progress}%` }} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => showToast('Tro giup')} className="rounded-full p-2 text-[#434655] transition-colors hover:bg-[#d3e4fe]">
              <span className="material-symbols-outlined">help</span>
            </button>
            <div className="ml-1 h-8 w-8 overflow-hidden rounded-full border border-[#c3c6d7]">
              <div className="flex h-full w-full items-center justify-center bg-[#004ac6] text-xs font-bold text-white">DT</div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <main className="flex flex-1 flex-col overflow-y-auto bg-[#f8f9ff] pb-12">
          <div className="mx-auto w-full max-w-5xl px-6 pt-6">
            <div className="group relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-[0px_10px_30px_rgba(0,0,0,0.15)]">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1a2a4a] to-[#0b1c30]">
                <span className="material-symbols-outlined text-6xl text-[#b4c5ff]">play_circle</span>
              </div>
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <button onClick={handleVideoPlay} className="flex h-16 w-16 items-center justify-center rounded-full bg-[#004ac6]/90 text-white backdrop-blur-sm transition-transform hover:scale-105">
                    <span className="material-symbols-outlined fill text-[32px]">play_arrow</span>
                  </button>
                </div>
                <div className="relative z-10 flex flex-col gap-2">
                  <div className="h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/30 transition-all hover:h-2" onClick={() => showToast('Tua video')}>
                    <div className="relative h-full w-1/3 rounded-full bg-[#004ac6]">
                      <div className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 scale-0 rounded-full bg-white shadow-md transition-transform group-hover/scrubber:scale-100" />
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      <button onClick={() => showToast('Tam dung')} className="transition-colors hover:text-[#b4c5ff]">
                        <span className="material-symbols-outlined">pause</span>
                      </button>
                      <button onClick={() => showToast('Chinh am luong')} className="transition-colors hover:text-[#b4c5ff]">
                        <span className="material-symbols-outlined">volume_up</span>
                      </button>
                      <span className="text-xs font-medium uppercase tracking-wider">12:34 / 45:00</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={() => showToast('Phu de')} className="transition-colors hover:text-[#b4c5ff]">
                        <span className="material-symbols-outlined">closed_caption</span>
                      </button>
                      <button onClick={() => showToast('Cai dat')} className="transition-colors hover:text-[#b4c5ff]">
                        <span className="material-symbols-outlined">settings</span>
                      </button>
                      <button onClick={() => showToast('Toan man hinh')} className="transition-colors hover:text-[#b4c5ff]">
                        <span className="material-symbols-outlined">fullscreen</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-12 mt-6">
              <div className="flex items-start justify-between">
                <div>
                  <span className="mb-1 inline-block rounded bg-[#006a61]/10 px-2 py-1 text-xs font-medium uppercase tracking-wider text-[#006a61]">Module 2</span>
                  <h2 className="text-2xl font-bold text-[#0b1c30]">React Basics: Components & Props</h2>
                </div>
                <button onClick={handleSaveNote} className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-[#004ac6] transition-colors hover:bg-[#004ac6]/10">
                  <span className="material-symbols-outlined text-[18px]">bookmark_add</span>
                  Save Note
                </button>
              </div>
              <p className="mt-2 max-w-3xl text-base text-[#434655]">
                Understand the core building blocks of React applications. We&apos;ll dive into creating
                reusable components, passing data via props, and managing basic internal state.
              </p>
            </div>

            <div className="min-h-[400px] overflow-hidden rounded-xl border border-[#c3c6d7]/50 bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
              <div className="flex border-b border-[#c3c6d7] bg-[#f8f9ff] px-4 pt-2">
                {tabs.map((tab) => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === tab.id ? "border-b-2 border-[#004ac6] font-bold text-[#004ac6]" : "text-[#434655] hover:text-[#004ac6]"}`}>{tab.label}</button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === "overview" && (
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                      <h3 className="mb-4 text-lg font-semibold text-[#0b1c30]">About this lesson</h3>
                      <p className="mb-6 leading-relaxed text-[#434655]">
                        In this lesson, we transition from vanilla JavaScript to React architecture. You
                        will learn how to break down a complex UI into manageable, isolated pieces called
                        components. We will explore the differences between functional and class components,
                        though our focus will remain heavily on modern functional approaches using Hooks.
                      </p>
                      <h4 className="mb-2 mt-6 text-lg font-semibold text-[#0b1c30]">Learning Objectives</h4>
                      <ul className="space-y-2 text-[#434655]">
                        {[
                          "Define what a React component is and why it's useful.",
                          "Create a basic functional component and render it to the DOM.",
                          "Pass data from parent to child component using props.",
                          "Understand unidirectional data flow in React.",
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="material-symbols-outlined mt-0.5 text-[20px] text-[#006a61]">check_circle</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col items-center rounded-xl border border-[#c3c6d7]/50 bg-[#e5eeff] p-4">
                      <h4 className="mb-4 text-xs font-medium uppercase tracking-widest text-[#434655]">Instructor</h4>
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#004ac6] text-lg font-bold text-white">
                          {course.instructor.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <h5 className="font-semibold text-[#0b1c30]">{course.instructor}</h5>
                          <p className="text-sm text-[#434655]">{course.instructorTitle}</p>
                        </div>
                      </div>
                      <button onClick={() => showToast('Xem ho so giang vien')} className="w-full rounded-lg border border-[#737686] px-4 py-2 text-sm font-medium text-[#0b1c30] transition-colors hover:bg-[#d3e4fe]">
                        View Profile
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === "qa" && (
                  <div className="space-y-6">
                    <div className="flex gap-3">
                      <input type="text" placeholder="Ask a question about this lesson..." className="w-full rounded-lg border border-[#c3c6d7] px-4 py-2.5 text-sm focus:border-[#004ac6] focus:outline-none" value={qaQuestion} onChange={e => setQaQuestion(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAskQuestion()} />
                      <button onClick={handleAskQuestion} className="rounded-lg bg-[#004ac6] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003ea8]">Ask</button>
                    </div>
                    {[
                      { user: "Minh Tu", time: "2 hours ago", q: "Can we use class components instead of functional components for this example?", replies: 3 },
                      { user: "Lan Anh", time: "5 hours ago", q: "Is there a way to pass multiple props more efficiently?", replies: 1 },
                    ].map((item) => (
                      <div key={item.q} className="rounded-lg border border-[#c3c6d7]/50 p-4">
                        <div className="mb-2 flex items-center gap-2 text-sm text-[#434655]">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#004ac6] text-[10px] font-bold text-white">{item.user[0]}</div>
                          <span className="font-medium text-[#0b1c30]">{item.user}</span>
                          <span>{item.time}</span>
                        </div>
                        <p className="mb-2 text-[#0b1c30]">{item.q}</p>
                        <button onClick={() => showToast('Xem tra loi')} className="text-sm font-semibold text-[#004ac6]">{item.replies} replies</button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "notes" && (
                  <div className="space-y-6">
                    <textarea placeholder="Type your notes here... Auto-saves when you stop typing." className="min-h-40 w-full rounded-lg border border-[#c3c6d7] p-4 text-sm focus:border-[#004ac6] focus:outline-none" value={noteText} onChange={e => setNoteText(e.target.value)} />
                    <div className="flex justify-end">
                      <button onClick={handleSaveNote} className="rounded-lg bg-[#004ac6] px-6 py-2 text-sm font-semibold text-white">Luu ghi chu</button>
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-[#0b1c30]">Saved Timestamp Notes</h4>
                      {["02:35 - Understanding component structure", "15:20 - Props drilling concept"].map((note) => (
                        <div key={note} className="flex items-center gap-3 rounded-lg border border-[#c3c6d7]/50 p-3 text-sm">
                          <span className="material-symbols-outlined text-[18px] text-[#006a61]">schedule</span>
                          <span className="text-[#434655]">{note}</span>
                          <button onClick={() => handleJumpToTimestamp(note.split(" - ")[0])} className="ml-auto text-[#004ac6]">
                            <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "resources" && (
                  <div className="space-y-3">
                    {[
                      { name: "React Official Docs - Components", type: "Link", size: "" },
                      { name: "Lesson Code Snippets", type: "ZIP", size: "2.4 MB" },
                      { name: "Cheat Sheet: React Props", type: "PDF", size: "340 KB" },
                    ].map((res) => (
                      <div key={res.name} className="flex items-center gap-3 rounded-lg border border-[#c3c6d7]/50 p-4 transition-colors hover:bg-[#e5eeff]">
                        <span className="material-symbols-outlined text-[#004ac6]">description</span>
                        <div className="flex-1">
                          <p className="font-medium text-[#0b1c30]">{res.name}</p>
                          {res.size && <p className="text-xs text-[#434655]">{res.type} &middot; {res.size}</p>}
                        </div>
                        <button onClick={() => showToast('Dang tai ' + res.name)} className="rounded-lg bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#003ea8]">Download</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        <aside className="hidden w-80 shrink-0 border-l border-[#c3c6d7] bg-[#e5eeff] lg:flex lg:flex-col">
          <div className="shrink-0 border-b border-[#c3c6d7] bg-white px-4 py-3">
            <h3 className="text-lg font-semibold text-[#0b1c30]">Course Content</h3>
            <p className="text-sm text-[#434655]">{course.sections.length} Modules &middot; {course.duration} remaining</p>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-2">
            {course.sections.map((section, sIdx) => {
              const isExpanded = expandedModules[sIdx]
              const isActive = sIdx === 1
              const isLocked = sIdx > 1
              return (
                <div key={section.title} className={`overflow-hidden rounded-lg ${isActive ? "border border-[#c3c6d7]/50 bg-white shadow-sm" : ""} ${isLocked ? "opacity-70" : ""}`}>
                  <button onClick={() => !isLocked && toggleModule(sIdx)} className={`flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors ${isActive ? "border-b border-[#c3c6d7]/30 bg-[#f8f9ff]" : "hover:bg-[#d3e4fe]"}`}>
                    <div>
                      <span className={`text-xs font-medium uppercase tracking-wider ${isActive ? "text-[#004ac6]" : "text-[#434655]"}`}>Module {sIdx + 1}</span>
                      <p className="mt-0.5 text-sm font-semibold leading-tight text-[#0b1c30]">{section.title}</p>
                    </div>
                    <span className={`material-symbols-outlined text-[#737686] ${isLocked ? "" : "transition-transform"} ${isExpanded && !isLocked ? "rotate-180" : ""}`}>{isLocked ? "lock" : "expand_more"}</span>
                  </button>
                  {isExpanded && !isLocked && (
                    <div className="bg-white py-1">
                      {section.lessons.map((lesson, lIdx) => {
                        const state = lIdx === 0 ? "completed" : lIdx === 1 ? "active" : "locked"
                        const icon = state === "completed" ? "check" : state === "active" ? "play_circle" : lesson.type === "Quiz" ? "assignment" : "lock"
                        return (
                          <div key={lesson.title} className={`flex items-start gap-2 px-3 py-2 ${state === "active" ? "border-l-4 border-[#004ac6] bg-[#004ac6]/5" : state === "locked" ? "opacity-60" : "cursor-pointer transition-colors hover:bg-[#e5eeff]"}`} onClick={() => state !== "locked" && !state && showToast('Chuyen bai hoc')}>
                            <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${state === "completed" ? "bg-[#006a61] text-white" : state === "active" ? "text-[#004ac6]" : "border border-[#737686] text-[#737686]"}`}>
                              <span className="material-symbols-outlined fill text-sm">{icon}</span>
                            </div>
                            <div>
                              <p className={`text-sm ${state === "active" ? "font-semibold text-[#004ac6]" : "text-[#0b1c30]"}`}>{lesson.title}</p>
                              <div className="mt-0.5 flex items-center gap-1 text-xs text-[#434655]">
                                <span className="material-symbols-outlined text-[12px]">{sectionIcons[lesson.type] || "play_circle"}</span>
                                <span>{lesson.duration}</span>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </aside>
      </div>
    </div>
  )
}
