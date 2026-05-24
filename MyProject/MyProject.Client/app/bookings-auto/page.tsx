'use client'

import Link from "next/link"
import { AutoQueryGrid } from "@servicestack/react"
import { ArrowRight, Database, ShieldCheck } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { ValidateAuth } from "@/lib/auth"
import SrcPage from "@/components/src-page"

function BookingsAuto() {
    return (
        <LmsShell>
            <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
                <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_360px]">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">AutoQuery CRUD</p>
                        <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Bookings CRUD</h1>
                        <p className="mt-3 max-w-2xl leading-7 text-[#57657a]">
                            Trang nay van dung dung template ServiceStack: `AutoQueryGrid` doc tu DTO `Booking`,
                            role `Employee`, API query/filter/sort/paging tu backend .NET.
                        </p>
                    </div>
                    <div className="rounded-lg border border-[#d6dce6] bg-white p-5 shadow-sm">
                        <div className="flex items-start gap-3">
                            <ShieldCheck className="mt-1 h-6 w-6 text-[#006a61]" />
                            <div>
                                <h2 className="font-bold text-[#0b1c30]">Protected route</h2>
                                <p className="mt-1 text-sm leading-6 text-[#57657a]">
                                    Giu nguyen `ValidateAuth(BookingsAuto, {`role: 'Employee'`})`.
                                </p>
                            </div>
                        </div>
                        <Link
                            href="/bookings-custom"
                            className="mt-5 inline-flex h-10 items-center gap-2 rounded-md border border-[#004ac6] px-4 text-sm font-semibold text-[#004ac6] hover:bg-[#dbe1ff]"
                        >
                            View Custom Bookings
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>

                <div className="rounded-lg border border-[#d6dce6] bg-white p-4 shadow-sm">
                    <div className="mb-4 flex items-center gap-2 border-b border-[#e0e3e5] pb-4">
                        <Database className="h-5 w-5 text-[#004ac6]" />
                        <h2 className="font-bold text-[#0b1c30]">Auto-generated grid</h2>
                    </div>
                    <AutoQueryGrid type="Booking"/>
                </div>

                <div className="mt-4 flex justify-center text-center text-gray-400">
                    <SrcPage path="bookings-auto/page.tsx" />
                </div>
            </section>
        </LmsShell>
    )
}

export default ValidateAuth(BookingsAuto, {role: 'Employee'})
