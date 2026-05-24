'use client'

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, Trash2 } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { courses as allCourses, formatVnd } from "@/lib/lms-data"
import type { Course } from "@/lib/lms-data"

export default function CartPage() {
  const [items, setItems] = useState<Course[]>(allCourses)

  const removeItem = (slug: string) => setItems(prev => prev.filter(c => c.slug !== slug))

  const total = items.reduce((sum, c) => sum + c.price, 0)
  const originalTotal = items.reduce((sum, c) => sum + (c.originalPrice || c.price), 0)

  if (items.length === 0) {
    return (
      <LmsShell>
        <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Gio hang</p>
            <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Khoa hoc cua ban</h1>
          </div>
          <div className="rounded-lg border border-[#d6dce6] bg-white p-12 text-center">
            <ShoppingCart className="mx-auto h-12 w-12 text-[#737686]" />
            <p className="mt-4 text-lg font-semibold text-[#57657a]">Gio hang trong</p>
            <Link href="/courses" className="mt-4 inline-flex h-11 items-center gap-2 rounded-md bg-[#004ac6] px-5 font-semibold text-white hover:bg-[#003ea8]">Kham pha khoa hoc</Link>
          </div>
        </section>
      </LmsShell>
    )
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Gio hang</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Khoa hoc cua ban</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-4">
            {items.map((course) => (
              <div key={course.slug} className="flex gap-4 rounded-lg border border-[#d6dce6] bg-white p-4 md:gap-6 md:p-5">
                <img className="h-24 w-36 shrink-0 rounded-md object-cover" src={course.image} alt={course.title} />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link href={`/courses/${course.slug}`} className="font-bold text-[#0b1c30] hover:text-[#004ac6]">{course.title}</Link>
                    <p className="mt-1 text-sm text-[#57657a]">{course.instructor}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-[#004ac6]">{formatVnd(course.price)}</span>
                      {course.originalPrice ? (
                        <span className="text-sm text-[#737686] line-through">{formatVnd(course.originalPrice)}</span>
                      ) : null}
                    </div>
                    <button onClick={() => removeItem(course.slug)} className="flex items-center gap-1 text-sm text-[#ba1a1a] hover:underline">
                      <Trash2 className="h-4 w-4" /> Xoa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-lg border border-[#d6dce6] bg-white p-6">
            <h2 className="font-bold text-[#0b1c30]">Tong cong</h2>
            <div className="mt-4 space-y-3 text-sm">
              {items.map((course) => (
                <div key={course.slug} className="flex justify-between">
                  <span className="text-[#57657a] truncate pr-2">{course.title}</span>
                  <span className="font-semibold">{formatVnd(course.price)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-2 border-t border-[#e0e3e5] pt-5">
              <div className="flex justify-between text-sm">
                <span className="text-[#57657a]">Tam tinh</span>
                <span>{formatVnd(originalTotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#57657a]">Giam gia</span>
                <span className="text-[#006a61]">-{formatVnd(originalTotal - total)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#004ac6]">
                <span>Tong</span>
                <span>{formatVnd(total)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#004ac6] font-semibold text-white hover:bg-[#003ea8]"
            >
              <ShoppingCart className="h-5 w-5" />
              Thanh toan ({items.length} khoa hoc)
            </Link>
            <Link href="/courses" className="mt-3 inline-flex h-11 w-full items-center justify-center text-sm font-semibold text-[#004ac6] hover:underline">
              Tiep tuc mua sam
            </Link>
          </aside>
        </div>
      </section>
    </LmsShell>
  )
}
