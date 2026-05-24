"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { allCourses } from "@/lib/lms-data"
import LmsShell from "@/components/lms/lms-shell"
import { createSection, createLesson, deleteSection, publishCourseFn } from "@/lib/data-source"

const componentLibrary = [
  { type: "video", icon: "play_circle", label: "Video Lesson" },
  { type: "article", icon: "article", label: "Article" },
  { type: "quiz", icon: "quiz", label: "Quiz" },
  { type: "document", icon: "description", label: "Document" },
  { type: "assignment", icon: "assignment", label: "Assignment" },
  { type: "discussion", icon: "forum", label: "Discussion" },
]

export default function BuilderClient() {
  const params = useParams()
  const id = Number(params.id)
  const course = allCourses[id - 1]
  const [modules, setModules] = useState(course?.sections ?? [])
  const [toast, setToast] = useState<string | null>(null)
  const [publishing, setPublishing] = useState(false)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  const handlePublish = async () => {
    setPublishing(true)
    const r = await publishCourseFn(id)
    if (r.succeeded) showToast('Khoa hoc da duoc publish!')
    setPublishing(false)
  }

  const handleAddModule = async () => {
    const r = await createSection(id, `Module ${modules.length + 1}`)
    if (r.succeeded) {
      setModules(prev => [...prev, { title: `Module ${prev.length + 1}`, duration: '0:00', lessons: [] }])
      showToast('Da them module')
    }
  }

  const handleDeleteModule = async (idx: number) => {
    const r = await deleteSection(idx)
    if (r.succeeded) {
      setModules(prev => prev.filter((_, i) => i !== idx))
      showToast('Da xoa module')
    }
  }

  const handleAddLesson = async (moduleIdx: number) => {
    const r = await createLesson(moduleIdx, { title: 'Lesson moi', type: 'Video', duration: '0:00' })
    if (r.succeeded) {
      setModules(prev => prev.map((m, i) => i === moduleIdx ? { ...m, lessons: [...(m.lessons || []), { title: 'Lesson moi', duration: '0:00', type: 'Video' }] } : m))
      showToast('Da them lesson')
    }
  }

  const handleAddComponent = (type: string) => {
    showToast(`Da them component: ${type}`)
  }

  if (!course) return <LmsShell><div className="p-8 text-center text-[#434655]">Course not found</div></LmsShell>

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl py-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">{course.title}</h1>
            <p className="text-sm text-[#434655]">Drag components to build your course curriculum</p>
          </div>
          <button onClick={handlePublish} disabled={publishing} className="rounded bg-[#004ac6] px-5 py-2 text-sm font-semibold text-white disabled:opacity-60">{publishing ? 'Dang publish...' : 'Publish'}</button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="rounded-lg border border-[#c3c6d7] bg-white p-4 shadow-sm lg:col-span-1">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#434655]">Components</h2>
            <div className="space-y-2">
              {componentLibrary.map((c) => (
                <button key={c.type} onClick={() => handleAddComponent(c.type)} className="flex w-full items-center gap-3 rounded border border-dashed border-[#c3c6d7] p-3 text-left text-sm text-[#0b1c30] transition-colors hover:border-[#004ac6] hover:bg-[#e5eeff]">
                  <span className="material-symbols-outlined text-[#004ac6]">{c.icon}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-3">
            {modules.map((mod, mi) => (
              <div key={mi} className="rounded-lg border border-[#c3c6d7] bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-[#c3c6d7] bg-[#f8f9ff] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined cursor-grab text-[#434655]" onMouseDown={() => {}}>drag_indicator</span>
                    <input className="border-0 bg-transparent text-sm font-bold text-[#0b1c30] focus:outline-none" defaultValue={mod.title} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#434655]">{mod.duration}</span>
                    <button onClick={() => handleDeleteModule(mi)} className="material-symbols-outlined text-sm text-[#434655] hover:text-red-600">delete</button>
                  </div>
                </div>
                <div className="p-4">
                  {mod.lessons.map((lesson, li) => (
                    <div key={li} className="mb-2 flex items-center justify-between rounded border border-[#eef0f5] bg-white px-3 py-2 last:mb-0">
                      <div className="flex items-center gap-3">
                        <span className={`material-symbols-outlined text-sm ${lesson.type === "Video" ? "text-blue-600" : lesson.type === "Quiz" ? "text-orange-600" : lesson.type === "Document" ? "text-green-600" : "text-purple-600"}`}>
                          {lesson.type === "Video" ? "play_circle" : lesson.type === "Quiz" ? "quiz" : lesson.type === "Document" ? "description" : "article"}
                        </span>
                        <span className="text-sm text-[#0b1c30]">{lesson.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#434655]">{lesson.duration}</span>
                        <span onClick={() => showToast('Tinh nang dang phat trien')} className="material-symbols-outlined cursor-pointer text-sm text-[#434655] hover:text-[#004ac6]">more_vert</span>
                      </div>
                    </div>
                  ))}
                  <button onClick={() => handleAddLesson(mi)} className="mt-2 flex w-full items-center justify-center gap-1 rounded border border-dashed border-[#c3c6d7] py-2 text-xs text-[#434655] hover:border-[#004ac6] hover:text-[#004ac6]">
                    <span className="material-symbols-outlined text-[14px]">add</span> Add Lesson
                  </button>
                </div>
              </div>
            ))}
            <button onClick={handleAddModule} className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#c3c6d7] bg-white p-4 text-sm text-[#434655] hover:border-[#004ac6] hover:text-[#004ac6]">
              <span className="material-symbols-outlined">add</span> Add Module
            </button>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
