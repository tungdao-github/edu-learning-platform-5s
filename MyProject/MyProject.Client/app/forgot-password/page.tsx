import Link from "next/link"
import { ArrowLeft, Mail } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"

export default function ForgotPasswordPage() {
  return (
    <LmsShell>
      <section className="mx-auto max-w-lg px-4 py-20">
        <Link href="/signin" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-[#004ac6] hover:underline">
          <ArrowLeft className="h-4 w-4" /> Quay lai dang nhap
        </Link>
        <div className="rounded-lg border border-[#d6dce6] bg-white p-8">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#dbe1ff]">
            <Mail className="h-7 w-7 text-[#004ac6]" />
          </div>
          <h1 className="mt-5 text-center text-2xl font-bold text-[#0b1c30]">Quen mat khau</h1>
          <p className="mt-2 text-center text-sm text-[#57657a]">Nhap email cua ban, chung toi se gui link dat lai mat khau.</p>
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#434655]">Email</label>
              <input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" placeholder="name@example.com" />
            </div>
            <button className="h-11 w-full rounded-md bg-[#004ac6] font-semibold text-white hover:bg-[#003ea8]">Gui link dat lai</button>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
