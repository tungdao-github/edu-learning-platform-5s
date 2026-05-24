import Link from "next/link"
import { Award, CheckCircle2, Mail, PlayCircle } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { courses } from "@/lib/lms-data"

export default function EnrollmentConfirmationPage() {
  const course = courses[0]
  return (
    <LmsShell>
      <section className="mx-auto max-w-2xl px-4 py-16">
        <div className="rounded-lg border border-[#d6dce6] bg-white p-8 text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#dbe1ff]">
            <CheckCircle2 className="h-10 w-10 text-[#004ac6]" />
          </div>
          <h1 className="mt-5 text-3xl font-bold text-[#0b1c30]">Dang ky thanh cong!</h1>
          <p className="mt-3 text-[#57657a]">Thong tin dang ky da duoc xu ly va ghi nhan.</p>

          <div className="mt-8 rounded-lg border-l-4 border-l-[#004ac6] bg-[#f7f9fb] p-5 text-left">
            <div className="flex items-center justify-between">
              <div><div className="text-xs text-[#006a61] font-semibold uppercase">Ma ghi danh</div><div className="font-bold text-[#0b1c30]">#ENR-{Date.now().toString(36).toUpperCase()}</div></div>
              <span className="rounded-full bg-[#86f2e4] px-3 py-1 text-xs font-bold text-[#006a61]">Da xac nhan</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-[#0b1c30]">{course.title}</h2>
            <div className="mt-2 flex flex-wrap gap-4 text-sm text-[#57657a]">
              <span className="flex items-center gap-1"><Award className="h-4 w-4" /> {course.instructor}</span>
              <span className="flex items-center gap-1"><Mail className="h-4 w-4" /> Kiem tra email de nhan huong dan</span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 text-left">
            <h3 className="font-bold text-[#0b1c30]">Cac buoc tiep theo</h3>
            <div className="grid gap-3 md:grid-cols-2">
              {[
                { step: "1", title: "Kiem tra email", desc: "Nhan huong dan truy cap khoa hoc qua email." },
                { step: "2", title: "Xem chuong trinh", desc: "Xem truoc noi dung va lich hoc." },
              ].map(item => (
                <div key={item.step} className="flex gap-3 rounded-md border border-[#e0e3e5] p-4">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded border border-[#c3c6d7] text-sm font-bold text-[#004ac6]">{item.step}</div>
                  <div><div className="font-semibold text-[#0b1c30]">{item.title}</div><div className="text-sm text-[#57657a]">{item.desc}</div></div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <Link href="/learn" className="inline-flex items-center gap-2 rounded-md bg-[#004ac6] px-6 py-3 font-semibold text-white"><PlayCircle className="h-5 w-5" /> Vao khoa hoc</Link>
            <Link href="/courses" className="inline-flex items-center gap-2 rounded-md border border-[#c3c6d7] px-6 py-3 font-semibold text-[#434655]">Kham pha them</Link>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
