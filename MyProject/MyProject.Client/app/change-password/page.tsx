import { KeyRound, Lock } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"

export default function ChangePasswordPage() {
  return (
    <LmsShell>
      <section className="mx-auto max-w-lg px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Bao mat</p>
          <h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Doi mat khau</h1>
        </div>
        <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
          <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full bg-[#dbe1ff]">
            <KeyRound className="h-7 w-7 text-[#004ac6]" />
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#434655]">Mat khau hien tai</label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737686]" />
                <input className="h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] pl-10 pr-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" type="password" placeholder="••••••••" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#434655]">Mat khau moi</label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737686]" />
                <input className="h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] pl-10 pr-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" type="password" placeholder="Toi thieu 8 ky tu" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#434655]">Xac nhan mat khau moi</label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737686]" />
                <input className="h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] pl-10 pr-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" type="password" placeholder="Nhap lai mat khau" />
              </div>
            </div>
            <button className="h-11 w-full rounded-md bg-[#004ac6] font-semibold text-white hover:bg-[#003ea8]">Cap nhat mat khau</button>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
