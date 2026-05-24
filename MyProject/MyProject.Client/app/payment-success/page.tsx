import Link from "next/link"
import { CheckCircle2, FileText, PlayCircle } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { courses, formatVnd } from "@/lib/lms-data"

export default function PaymentSuccessPage() {
  const course = courses[0]

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#86f2e4]">
            <CheckCircle2 className="h-10 w-10 text-[#006a61]" />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-[#0b1c30]">Thanh toan thanh cong!</h1>
          <p className="mt-3 text-lg text-[#57657a]">Chuc mung! Ban da dang ky khoa hoc thanh cong.</p>
        </div>

        <div className="mx-auto mt-8 max-w-xl rounded-lg border border-[#d6dce6] bg-white p-6">
          <div className="space-y-3 border-b border-[#e0e3e5] pb-5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#57657a]">Ma don hang</span>
              <span className="font-bold">#DH-{Date.now().toString(36).toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#57657a]">Khoa hoc</span>
              <span>{course.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#57657a]">So tien</span>
              <span className="text-lg font-bold text-[#004ac6]">{formatVnd(course.price)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#57657a]">Trang thai</span>
              <span className="rounded bg-[#86f2e4] px-2 py-0.5 text-xs font-bold text-[#006a61]">Da thanh toan</span>
            </div>
          </div>

          <div className="mt-5 flex gap-4">
            <Link
              href="/learn"
              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[#004ac6] px-4 py-3 font-semibold text-white hover:bg-[#003ea8]"
            >
              <PlayCircle className="h-5 w-5" /> Bat dau hoc
            </Link>
            <button className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#c3c6d7] px-4 py-3 font-semibold text-[#434655] hover:bg-[#f2f4f6]">
              <FileText className="h-5 w-5" /> Xem hoa don
            </button>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-[#0b1c30]">Khoa hoc goi y cho ban</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {courses.slice(1).map((c) => (
              <Link key={c.slug} href={`/courses/${c.slug}`} className="group flex gap-4 rounded-lg border border-[#d6dce6] bg-white p-4 hover:shadow-md">
                <img className="h-20 w-28 shrink-0 rounded-md object-cover" src={c.image} alt={c.title} />
                <div>
                  <h3 className="font-bold text-[#0b1c30] group-hover:text-[#004ac6]">{c.title}</h3>
                  <p className="mt-1 text-sm text-[#57657a]">{c.instructor}</p>
                  <p className="mt-1 font-bold text-[#004ac6]">{formatVnd(c.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
