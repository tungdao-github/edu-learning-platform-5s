"use client"

import { useState, useEffect } from "react"
import { CreditCard, Percent, QrCode, Ticket, Wallet } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getCourses, validateCoupon, placeOrder } from "@/lib/data-source"
import type { CourseViewModel } from "@/lib/data-source"

const formatVnd = (value: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(value)

const payments = [
  { id: "momo", label: "MoMo QR", icon: QrCode },
  { id: "vnpay", label: "VNPay", icon: Wallet },
  { id: "zalopay", label: "ZaloPay", icon: CreditCard },
]

export default function CheckoutPage() {
  const [method, setMethod] = useState("momo")
  const [coupon, setCoupon] = useState("")
  const [discount, setDiscount] = useState(0)
  const [couponApplied, setCouponApplied] = useState(false)
  const [course, setCourse] = useState<CourseViewModel | null>(null)
  const [processing, setProcessing] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [refCode, setRefCode] = useState("")

  useEffect(() => {
    getCourses().then(r => { if (r.succeeded && r.response && r.response.length > 0) setCourse(r.response[0]) })
  }, [])

  const total = (course?.price ?? 0) - discount

  if (!course) return <LmsShell><div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 text-center text-[#57657a]">Loading...</div></LmsShell>

  const applyCoupon = async () => {
    const result = await validateCoupon(coupon, course.price)
    if (result.succeeded && result.response?.isValid) {
      setDiscount(result.response.discountAmount)
      setCouponApplied(true)
    } else {
      alert(result.response?.message || result.error?.message || "Ma giam gia khong hop le!")
    }
  }

  const handlePayment = async () => {
    setProcessing(true)
    const result = await placeOrder([course.id ?? 0], method, couponApplied ? coupon : undefined)
    if (result.succeeded && result.response?.paymentUrl) {
      window.location.href = result.response.paymentUrl
    } else if (result.succeeded) {
      window.location.href = '/payment-success'
    } else {
      alert(result.error?.message || 'Thanh toan that bai')
    }
    setProcessing(false)
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Thanh toan</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Hoan tat don hang</h1>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="space-y-6">
            <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <h2 className="text-lg font-bold text-[#0b1c30]">Thong tin khach hang</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div><label className="block text-sm font-semibold text-[#434655]">Ho ten</label><input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" placeholder="Dao Tung" value={name} onChange={e => setName(e.target.value)} /></div>
                <div><label className="block text-sm font-semibold text-[#434655]">Email</label><input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6]" type="email" placeholder="tung@example.com" value={email} onChange={e => setEmail(e.target.value)} /></div>
                <div><label className="block text-sm font-semibold text-[#434655]">So dien thoai</label><input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm" placeholder="+84 123 456 789" value={phone} onChange={e => setPhone(e.target.value)} /></div>
                <div><label className="block text-sm font-semibold text-[#434655]">Ma gioi thieu</label><input className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm" placeholder="AFFILIATE123" value={refCode} onChange={e => setRefCode(e.target.value)} /></div>
              </div>
            </div>

            <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <h2 className="text-lg font-bold text-[#0b1c30]">Phuong thuc thanh toan</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {payments.map(p => (
                  <button key={p.id} onClick={() => setMethod(p.id)}
                    className={`flex h-20 items-center justify-center gap-2 rounded-md border-2 font-semibold transition-all ${method === p.id ? "border-[#004ac6] bg-[#dbe1ff] text-[#003ea8]" : "border-[#c3c6d7] bg-[#f7f9fb] text-[#434655] hover:border-[#004ac6]"}`}>
                    <p.icon className="h-5 w-5" /> {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <h2 className="text-lg font-bold text-[#0b1c30]">Ma giam gia</h2>
              <div className="mt-4 flex gap-3">
                <div className="flex flex-1 items-center rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3">
                  <Ticket className="mr-2 h-4 w-4 text-[#737686]" />
                  <input className="h-11 flex-1 border-0 bg-transparent text-sm focus:ring-0" placeholder="Nhap ma giam gia..." value={coupon} onChange={e => setCoupon(e.target.value)} disabled={couponApplied} />
                </div>
                {couponApplied ? (
                  <button onClick={() => { setCouponApplied(false); setDiscount(0); setCoupon("") }} className="h-11 rounded-md bg-[#ba1a1a] px-4 text-sm font-semibold text-white">Huy</button>
                ) : (
                  <button onClick={applyCoupon} className="h-11 rounded-md bg-[#006a61] px-4 text-sm font-semibold text-white">Ap dung</button>
                )}
              </div>
              {couponApplied && <p className="mt-2 text-sm text-[#006a61]">Da ap dung ma giam gia! Giam {formatVnd(discount)}</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded border border-[#c3c6d7] px-2 py-1 text-xs text-[#57657a] cursor-pointer hover:bg-[#f2f4f6]" onClick={() => { if(!couponApplied){setCoupon("WELCOME50")}}}>WELCOME50</span>
                <span className="rounded border border-[#c3c6d7] px-2 py-1 text-xs text-[#57657a] cursor-pointer hover:bg-[#f2f4f6]" onClick={() => { if(!couponApplied){setCoupon("SUMMER100")}}}>SUMMER100</span>
              </div>
            </div>
          </div>

          <aside className="h-fit space-y-6">
            <div className="rounded-lg border border-[#d6dce6] bg-white p-6">
              <h2 className="font-bold text-[#0b1c30]">Don hang</h2>
              <div className="mt-4 flex gap-3">
                <img className="h-16 w-24 shrink-0 rounded-md object-cover" src={course.image} alt={course.title} />
                <div><div className="font-bold text-sm">{course.title}</div><div className="text-xs text-[#57657a]">{course.instructor}</div></div>
              </div>
              <div className="mt-5 space-y-2 border-t border-[#e0e3e5] pt-5 text-sm">
                <div className="flex justify-between"><span className="text-[#57657a]">Gia goc</span><span>{formatVnd(course.originalPrice || course.price)}</span></div>
                {course.originalPrice && <div className="flex justify-between text-[#006a61]"><span>Giam gia</span><span>-{formatVnd(course.originalPrice - course.price)}</span></div>}
                {discount > 0 && <div className="flex justify-between text-[#006a61]"><span>Ma giam gia</span><span>-{formatVnd(discount)}</span></div>}
                <div className="flex justify-between"><span className="text-[#57657a]">VAT</span><span>0</span></div>
                <div className="flex justify-between text-lg font-bold text-[#004ac6]"><span>Tong</span><span>{formatVnd(total)}</span></div>
              </div>
              <button onClick={handlePayment} disabled={processing} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#004ac6] font-semibold text-white hover:bg-[#003ea8] text-base disabled:opacity-60">
                {processing ? 'Dang xu ly...' : <><CreditCard className="h-5 w-5" /> Thanh toan {formatVnd(total)}</>}
              </button>
              <p className="mt-3 text-center text-xs text-[#737686]">Bang cach thanh toan, ban dong y voi dieu khoan su dung</p>
            </div>
            <div className="rounded-lg border border-[#d6dce6] bg-white p-4 text-center text-sm text-[#57657a]">
              <span className="flex items-center justify-center gap-1"><Percent className="h-4 w-4 text-[#006a61]" /> Dam bao hoan tien trong 30 ngay</span>
            </div>
          </aside>
        </div>
      </section>
    </LmsShell>
  )
}
