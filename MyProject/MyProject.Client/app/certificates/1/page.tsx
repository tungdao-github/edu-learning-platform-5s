import Link from "next/link"
import { ArrowLeft, Award, Download, Printer, Share2 } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { courses } from "@/lib/lms-data"

export default function CertificateDetailPage() {
  const course = courses[0]
  return (
    <LmsShell>
      <section className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
        <Link href="/certificates" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-[#004ac6] hover:underline">
          <ArrowLeft className="h-4 w-4" /> Quay lai
        </Link>
        <div className="overflow-hidden rounded-lg border border-[#d6dce6] bg-white">
          <div className="border-b-4 border-[#004ac6] bg-gradient-to-br from-[#f8f9ff] to-[#dbe1ff] p-10 text-center">
            <Award className="mx-auto h-20 w-20 text-[#ffb95f]" />
            <h1 className="mt-4 text-3xl font-bold text-[#0b1c30]">Chung chi hoan thanh</h1>
            <p className="mt-2 text-lg text-[#57657a]">Xac nhan hoan thanh khoa hoc</p>
          </div>
          <div className="p-8 text-center">
            <p className="text-sm text-[#57657a]">Chung nhan</p>
            <h2 className="mt-1 text-2xl font-bold text-[#0b1c30]">Dao Tung</h2>
            <p className="mt-1 text-sm text-[#57657a]">da hoan thanh khoa hoc</p>
            <h3 className="mt-2 text-xl font-bold text-[#004ac6]">{course.title}</h3>
            <div className="mx-auto mt-6 max-w-xs space-y-2 border-t border-[#e0e3e5] pt-6 text-sm">
              <div className="flex justify-between"><span>Ma chung chi</span><span className="font-bold">CERT-001</span></div>
              <div className="flex justify-between"><span>Ngay cap</span><span>15/05/2026</span></div>
              <div className="flex justify-between"><span>Xep loai</span><span className="font-bold text-[#006a61]">A (95%)</span></div>
            </div>
            <div className="mt-8 flex justify-center gap-4">
              <button className="inline-flex items-center gap-2 rounded-md bg-[#004ac6] px-5 py-2.5 font-semibold text-white"><Download className="h-4 w-4" /> Tai PDF</button>
              <button className="inline-flex items-center gap-2 rounded-md border border-[#c3c6d7] px-5 py-2.5 font-semibold text-[#434655]"><Printer className="h-4 w-4" /> In</button>
              <button className="inline-flex items-center gap-2 rounded-md border border-[#c3c6d7] px-5 py-2.5 font-semibold text-[#434655]"><Share2 className="h-4 w-4" /> Chia se</button>
            </div>
          </div>
        </div>
      </section>
    </LmsShell>
  )
}
