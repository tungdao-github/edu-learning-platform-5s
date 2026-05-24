"use client"

import Link from "next/link"
import LmsShell from "@/components/lms/lms-shell"

interface TimelineStep {
  status: "completed" | "in_progress" | "pending"
  title: string
  description: string
  timestamp: string
}

interface EnrolledCourse {
  thumbnail: string
  title: string
  price: number
}

const timelineSteps: TimelineStep[] = [
  { status: "completed", title: "Order Placed", description: "Your order has been created successfully.", timestamp: "23/05/2026 21:55:30" },
  { status: "completed", title: "Payment Processing", description: "Payment is being processed via MoMo.", timestamp: "23/05/2026 21:56:00" },
  { status: "completed", title: "Payment Confirmed", description: "Payment received and verified.", timestamp: "23/05/2026 21:57:15" },
  { status: "in_progress", title: "Course Activated", description: "Activating course access for your account.", timestamp: "23/05/2026 21:58:00" },
  { status: "pending", title: "Access Granted", description: "You will be able to start learning once activated.", timestamp: "—" },
]

const enrolledCourses: EnrolledCourse[] = [
  { thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=80", title: "Lap trinh Web tu Zero den Hero", price: 599000 },
  { thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=200&q=80", title: "AI cho hoc tap va cong viec", price: 799000 },
]

const formatVnd = (amount: number) => amount.toLocaleString("vi-VN") + " VND"

function StepIcon({ status }: { status: string }) {
  if (status === "completed") return <span className="material-symbols-outlined text-[#006a61] text-2xl">check_circle</span>
  if (status === "in_progress") return <span className="material-symbols-outlined text-[#004ac6] text-2xl">hourglass_top</span>
  return <span className="material-symbols-outlined text-gray-300 text-2xl">radio_button_unchecked</span>
}

export default function TrackingClient({ id }: { id?: string }) {
  const orderId = (id ?? "0").toUpperCase().padStart(6, "0")

  return (
    <LmsShell>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <span className="material-symbols-outlined text-[#004ac6] text-3xl">local_shipping</span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Order Tracking</h1>
            <p className="text-gray-500 text-sm">Order #{orderId}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Order Progress</h2>
              <div className="relative">
                {timelineSteps.map((step, i) => (
                  <div key={i} className="flex gap-4 pb-8 last:pb-0 relative">
                    {i < timelineSteps.length - 1 && (
                      <div className={`absolute left-[11px] top-8 w-0.5 h-full -z-10 ${step.status === "completed" ? "bg-[#006a61]" : "bg-gray-200"}`} />
                    )}
                    <div className="flex-shrink-0 w-6 flex justify-center"><StepIcon status={step.status} /></div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-medium ${step.status === "pending" ? "text-gray-400" : "text-gray-900"}`}>{step.title}</h3>
                      <p className="text-sm text-gray-500">{step.description}</p>
                      <p className="text-xs text-gray-400 mt-1">{step.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Enrolled Courses</h2>
              <div className="space-y-4">
                {enrolledCourses.map((course, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-[#f8f9ff]">
                    <img src={course.thumbnail} alt={course.title} className="w-16 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{course.title}</p>
                      <p className="text-sm text-gray-500">{formatVnd(course.price)}</p>
                    </div>
                    <Link href={`/learn/${i + 1}`} className="shrink-0 rounded bg-[#004ac6] px-3 py-1.5 text-xs font-semibold text-white">Hoc ngay</Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Details</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Method</span><span className="font-medium">MoMo QR</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Transaction</span><span className="font-medium font-mono text-xs">MOMO{Date.now().toString(36).toUpperCase()}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Total</span><span className="font-medium text-[#004ac6]">{formatVnd(1398000)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Status</span><span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full bg-green-100 text-green-800">Completed</span></div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
              <div className="space-y-3">
                <Link href={`/learn/${id || 1}`} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#004ac6] text-white rounded-lg hover:bg-[#003da8] transition-colors text-sm font-medium">
                  <span className="material-symbols-outlined text-lg">play_circle</span>View Course
                </Link>
                <Link href={`/invoice/INV-${orderId}`} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-[#004ac6] text-[#004ac6] rounded-lg hover:bg-[#f0f4ff] transition-colors text-sm font-medium">
                  <span className="material-symbols-outlined text-lg">download</span>Download Invoice
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
