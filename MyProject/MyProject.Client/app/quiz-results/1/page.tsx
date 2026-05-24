import Link from "next/link"
import { BarChart3, CheckCircle2, Home, RotateCcw, XCircle } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"

const results = [
  { q: "HTML viet tat cua tu gi?", correct: true },
  { q: "The nao dung de tao lien ket trong HTML?", correct: true },
  { q: "CSS dung de lam gi?", correct: true },
  { q: "JavaScript la ngon ngu gi?", correct: false },
]

export default function QuizResultsPage() {
  const score = results.filter(r => r.correct).length
  const total = results.length
  const percent = Math.round((score / total) * 100)

  return (
    <LmsShell>
      <section className="mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-lg border border-[#d6dce6] bg-white p-8 text-center">
          <div className={`mx-auto grid h-24 w-24 place-items-center rounded-full ${percent >= 70 ? "bg-[#86f2e4]" : "bg-[#ffddb8]"}`}>
            <span className="text-4xl font-bold text-[#0b1c30]">{percent}%</span>
          </div>
          <h1 className="mt-5 text-3xl font-bold text-[#0b1c30]">{percent >= 70 ? "Chuc mung!" : "Hay thu lai!"}</h1>
          <p className="mt-2 text-lg text-[#57657a]">Ban tra loi dung <strong className="text-[#004ac6]">{score}/{total}</strong> cau.</p>

          <div className="mx-auto mt-6 flex max-w-xs items-center gap-4 rounded-lg bg-[#f7f9fb] p-4 text-sm">
            <BarChart3 className="h-8 w-8 text-[#004ac6]" />
            <div className="flex-1">
              <div className="flex justify-between"><span>Diem</span><span className="font-bold">{score}/{total}</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-[#e0e3e5]"><div className="h-full rounded-full bg-[#004ac6]" style={{ width: `${percent}%` }} /></div>
            </div>
          </div>

          <div className="mt-8 space-y-3 text-left">
            {results.map((r, i) => (
              <div key={i} className={`flex items-start gap-3 rounded-md border p-4 ${r.correct ? "border-[#86f2e4] bg-[#e6faf6]" : "border-[#ffdad6] bg-[#fff5f4]"}`}>
                {r.correct ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#006a61]" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#ba1a1a]" />}
                <div>
                  <div className="font-semibold text-[#0b1c30]">{r.q}</div>
                  <div className={`text-sm ${r.correct ? "text-[#006a61]" : "text-[#ba1a1a]"}`}>{r.correct ? "Dung" : "Sai"}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <Link href="/quiz/1" className="inline-flex items-center gap-2 rounded-md bg-[#004ac6] px-6 py-2.5 font-semibold text-white"><RotateCcw className="h-4 w-4" /> Lam lai</Link>
            <Link href="/learn" className="inline-flex items-center gap-2 rounded-md border border-[#c3c6d7] px-6 py-2.5 font-semibold text-[#434655]"><Home className="h-4 w-4" /> Ve bai hoc</Link>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
