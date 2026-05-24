"use client"

import { useState } from "react"
import Link from "next/link"
import LmsShell from "@/components/lms/lms-shell"
import { allCourses } from "@/lib/lms-data"

export default function CredentialsPage() {
  const credentials = allCourses.filter((c) => c.progress != null && c.progress >= 80)

  return (
    <LmsShell>
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0b1c30]">My Credentials</h1>
          <p className="mt-1 text-[#434655]">Certificates and academic credentials you&apos;ve earned</p>
        </div>

        {credentials.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#c3c6d7] py-20 text-center">
            <span className="material-symbols-outlined mb-4 text-5xl text-[#c3c6d7]">verified</span>
            <h2 className="text-xl font-bold text-[#0b1c30]">No credentials yet</h2>
            <p className="mt-1 text-[#434655]">Complete courses to earn certificates and credentials.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {credentials.map((cred) => (
              <div key={cred.slug} className="group overflow-hidden rounded-xl border border-[#c3c6d7]/30 bg-white shadow-sm transition-all hover:shadow-md">
                <div className="flex flex-col p-6">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#dbe1ff]">
                      <span className="material-symbols-outlined text-2xl text-[#004ac6]">verified</span>
                    </div>
                    <span className="rounded-full bg-[#006a61]/10 px-3 py-1 text-xs font-medium text-[#006a61]">Certificate</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0b1c30] transition-colors group-hover:text-[#004ac6]">{cred.title}</h3>
                  <p className="mt-1 text-sm text-[#434655]">Issued by DaiViet Learn &middot; {cred.instructor}</p>
                  <div className="mt-4 flex items-center gap-4 text-sm text-[#434655]">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">calendar_today</span> Completed 2024</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">star</span> Grade: A</span>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <button className="rounded-lg bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#003ea8]">View Certificate</button>
                    <button className="rounded-lg border border-[#c3c6d7] px-4 py-2 text-sm transition-colors hover:bg-[#e5eeff]">Share</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </LmsShell>
  )
}
