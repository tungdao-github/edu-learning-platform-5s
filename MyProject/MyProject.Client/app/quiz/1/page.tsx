"use client"

import { useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight, Clock } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"

const questions = [
  { id: 1, text: "HTML viet tat cua tu gi?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "High Tech Modern Language"], correct: 0 },
  { id: 2, text: "The nao dung de tao lien ket trong HTML?", options: ["<link>", "<a>", "<href>", "<url>"], correct: 1 },
  { id: 3, text: "CSS dung de lam gi?", options: ["Xu ly database", "Dinh dang giao dien", "Xu ly logic", "Kiem tra validate"], correct: 1 },
  { id: 4, text: "JavaScript la ngon ngu gi?", options: ["Bien dich", "Thong dich", "May ao", "Tat ca deu sai"], correct: 1 },
]

export default function QuizPage() {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)

  const q = questions[current]
  const selected = answers[current]

  const select = (idx: number) => {
    if (submitted) return
    const next = [...answers]
    next[current] = idx
    setAnswers(next)
  }

  const submit = () => {
    setSubmitted(true)
  }

  const score = submitted ? answers.reduce((acc, a, i) => acc + (a === questions[i].correct ? 1 : 0), 0) : 0

  return (
    <LmsShell>
      <section className="mx-auto max-w-3xl px-4 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#0b1c30]">Quiz: Nen tang Web</h1>
          <span className="flex items-center gap-2 rounded-md bg-[#dbe1ff] px-3 py-1.5 text-sm font-semibold text-[#003ea8]">
            <Clock className="h-4 w-4" /> {questions.length - current} cau con lai
          </span>
        </div>

        <div className="mb-6 h-2 overflow-hidden rounded-full bg-[#e0e3e5]">
          <div className="h-full rounded-full bg-[#004ac6] transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
        </div>

        {submitted ? (
          <div className="rounded-lg border border-[#d6dce6] bg-white p-8 text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#86f2e4]">
              <CheckCircle2 className="h-10 w-10 text-[#006a61]" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-[#0b1c30]">Hoan thanh!</h2>
            <p className="mt-2 text-lg text-[#57657a]">Ban tra loi dung <strong className="text-[#004ac6]">{score}/{questions.length}</strong> cau</p>
            <div className="mt-6 flex justify-center gap-4">
              <button onClick={() => { setAnswers([]); setCurrent(0); setSubmitted(false) }} className="rounded-md bg-[#004ac6] px-6 py-2.5 font-semibold text-white">Lam lai</button>
              <button className="rounded-md border border-[#c3c6d7] px-6 py-2.5 font-semibold text-[#434655]">Xem dap an</button>
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
            <div className="mb-1 text-sm text-[#57657a]">Cau hoi {current + 1}/{questions.length}</div>
            <h2 className="mt-3 text-xl font-bold text-[#0b1c30]">{q.text}</h2>
            <div className="mt-6 space-y-3">
              {q.options.map((opt, idx) => (
                <button key={idx} onClick={() => select(idx)}
                  className={`flex w-full items-center rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors ${selected === idx ? "border-[#004ac6] bg-[#dbe1ff] text-[#003ea8]" : "border-[#c3c6d7] text-[#434655] hover:bg-[#f7f9fb]"}`}>
                  <span className="mr-3 grid h-7 w-7 place-items-center rounded-full border text-xs font-bold">{String.fromCharCode(65 + idx)}</span>
                  {opt}
                </button>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-[#e0e3e5] pt-5">
              <button disabled={current === 0} onClick={() => setCurrent(current - 1)} className="flex items-center gap-1 rounded-md border border-[#c3c6d7] px-4 py-2 text-sm font-semibold text-[#434655] disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> Truoc</button>
              {current < questions.length - 1 ? (
                <button disabled={selected === undefined} onClick={() => setCurrent(current + 1)} className="flex items-center gap-1 rounded-md bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">Sau <ChevronRight className="h-4 w-4" /></button>
              ) : (
                <button onClick={submit} className="rounded-md bg-[#006a61] px-6 py-2 font-semibold text-white">Nop bai</button>
              )}
            </div>
          </div>
        )}
      </section>
    </LmsShell>
  )
}
