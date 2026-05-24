import LmsShell from "@/components/lms/lms-shell"
import type { Metadata } from "next"

export const metadata: Metadata = { title: "Faculty Support | Admin" }

export default function FacultyPage() {
  return (
    <LmsShell>
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-[#0b1c30]">Faculty Support & Resources</h1>
          <p className="mt-2 text-lg text-[#434655]">How can we help you teach?</p>
          <div className="mx-auto mt-6 max-w-xl">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#737686]">search</span>
              <input className="w-full rounded-xl border border-[#c3c6d7] bg-white py-3.5 pl-12 pr-4 text-base shadow-sm focus:border-[#004ac6] focus:outline-none" placeholder="Search the knowledge base..." />
            </div>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "school", title: "Pedagogical Guidelines", desc: "Best practices for online teaching" },
            { icon: "code", title: "Tech Documentation", desc: "Platform setup and integrations" },
            { icon: "palette", title: "Branding Assets", desc: "Logos, templates, style guides" },
            { icon: "support_agent", title: "IT Support Tickets", desc: "Report issues and get help" },
          ].map((item) => (
            <div key={item.title} className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <span className="material-symbols-outlined mb-3 text-2xl text-[#004ac6]">{item.icon}</span>
              <h3 className="font-semibold text-[#0b1c30]">{item.title}</h3>
              <p className="mt-1 text-sm text-[#434655]">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white shadow-sm">
            <div className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#0b1c30]">Featured Training</h3>
                <span className="rounded bg-[#006a61]/10 px-2 py-0.5 text-xs text-[#006a61]">Webinar</span>
              </div>
              <div className="mb-4 aspect-video rounded-lg bg-gradient-to-br from-[#004ac6]/20 to-[#006a61]/20" />
              <h4 className="font-semibold text-[#0b1c30]">Advanced Course Design Workshop</h4>
              <p className="mt-1 text-sm text-[#434655]">Learn how to structure engaging online courses with multimedia elements.</p>
              <button className="mt-4 rounded-lg bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003ea8]">Register Now</button>
            </div>
          </div>

          <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-5 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">My Tickets</h3>
            <div className="space-y-3">
              {[
                { id: "REQ-8291", title: "Unable to upload course video", status: "IN PROGRESS", color: "text-[#996100] bg-[#996100]/10" },
                { id: "REQ-8102", title: "Grade sync issue with LMS", status: "RESOLVED", color: "text-[#006a61] bg-[#006a61]/10" },
              ].map((t) => (
                <div key={t.id} className="rounded-lg border border-[#c3c6d7]/30 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#0b1c30]">{t.title}</p>
                      <p className="text-xs text-[#434655]">{t.id}</p>
                    </div>
                    <span className={`rounded px-2 py-0.5 text-xs font-medium ${t.color}`}>{t.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm font-semibold text-[#004ac6] hover:underline">View Ticket History</button>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
