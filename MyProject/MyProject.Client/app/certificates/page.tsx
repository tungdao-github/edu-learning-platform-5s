import Link from "next/link"
import { Award, Download, Share2 } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { courses } from "@/lib/lms-data"

const certificates = [
  { id: "CERT-001", course: courses[0], completedDate: "15/05/2026", grade: "A" },
]

export default function CertificatesPage() {
  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Chung chi</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Chung chi cua toi</h1>
        </div>
        {certificates.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {certificates.map((cert) => (
              <div key={cert.id} className="overflow-hidden rounded-lg border border-[#d6dce6] bg-white transition-shadow hover:shadow-md">
                <div className="bg-gradient-to-br from-[#004ac6] to-[#003ea8] p-8 text-center text-white">
                  <Award className="mx-auto h-16 w-16 text-[#ffb95f]" />
                  <h3 className="mt-4 text-xl font-bold">Chung chi hoan thanh</h3>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-[#0b1c30]">{cert.course.title}</h4>
                  <div className="mt-3 space-y-1 text-sm text-[#57657a]">
                    <div className="flex justify-between"><span>Ma chung chi</span><span className="font-semibold text-[#0b1c30]">{cert.id}</span></div>
                    <div className="flex justify-between"><span>Ngay hoan thanh</span><span>{cert.completedDate}</span></div>
                    <div className="flex justify-between"><span>Xep loai</span><span className="font-bold text-[#006a61]">{cert.grade}</span></div>
                  </div>
                  <div className="mt-5 flex gap-2">
                    <button className="flex flex-1 items-center justify-center gap-1 rounded-md bg-[#004ac6] px-3 py-2 text-sm font-semibold text-white"><Download className="h-4 w-4" /> Tai PDF</button>
                    <button className="flex items-center justify-center gap-1 rounded-md border border-[#c3c6d7] px-3 py-2 text-sm font-semibold text-[#434655]"><Share2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-[#d6dce6] bg-white py-20 text-center">
            <Award className="mx-auto h-16 w-16 text-[#c3c6d7]" />
            <p className="mt-4 text-[#57657a]">Ban chua co chung chi nao. Hoan thanh khoa hoc de nhan chung chi!</p>
          </div>
        )}
      </section>
    </LmsShell>
  )
}
