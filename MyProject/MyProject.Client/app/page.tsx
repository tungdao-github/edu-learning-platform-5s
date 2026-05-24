import Link from "next/link"
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CreditCard,
  Languages,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UsersRound,
  BookOpen,
  LayoutDashboard,
  Menu,
} from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import CourseCard from "@/components/lms/course-card"
import DashboardLink from "@/components/lms/dashboard-link"
import { getHomepageData, getCourses } from "@/lib/data-source"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "DaiViet Learn | Nen tang hoc truc tuyen",
  description: "Website hoc truc tuyen .NET 10 + Next.js voi Identity, thanh toan, AI va dashboard quan tri.",
}

const features = [
  { icon: ShieldCheck, title: "Identity & phan quyen", text: "Dang ky, dang nhap, email verification, 2FA va role Student/Instructor/Admin." },
  { icon: CreditCard, title: "Thanh toan Viet Nam", text: "Thiet ke san sang cho MoMo, VNPay, ZaloPay, coupon va hoa don PDF." },
  { icon: Bot, title: "AI tu van khoa hoc", text: "Chatbot goi y khoa hoc theo muc tieu, level, thoi gian va ngan sach." },
  { icon: Languages, title: "Da ngon ngu", text: "Mac dinh Tieng Viet, co duong mo rong cho English va locale tien te/ngay gio." },
]

export default async function Index() {
  const [homepage, coursesResult] = await Promise.all([
    getHomepageData(),
    getCourses(),
  ])
  const hp = homepage.response ?? {
    metrics: [
      { label: 'Hoc vien', value: '18,420', icon: 'group' },
      { label: 'Khoa hoc', value: '256', icon: 'menu_book' },
    ],
    features: [],
    trustSignals: [],
  }
  const courses = coursesResult.response ?? []

  return (
    <LmsShell>
      <section className="border-b border-[#c3c6d7] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-16">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md bg-[#dbe1ff] px-3 py-2 text-sm font-bold text-[#003ea8]">
              <Sparkles className="h-4 w-4" />
              .NET 10 + Next.js 16 + ServiceStack LMS
            </div>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-[#0b1c30] md:text-5xl lg:text-6xl">
              Nen tang hoc truc tuyen cho hoc vien, giang vien va quan tri vien.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#57657a]">
              Giu nguyen cau truc template hien co, mo rong thanh he thong LMS co catalog khoa hoc,
              thanh toan, learning player, dashboard giang vien, admin panel va AI ho tro hoc tap.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/courses" className="inline-flex h-11 items-center gap-2 rounded-md bg-[#004ac6] px-5 font-semibold text-white shadow-sm hover:bg-[#003ea8]">
                <PlayCircle className="h-5 w-5" />
                Kham pha khoa hoc
              </Link>
              <DashboardLink />
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {(hp.trustSignals?.length ? hp.trustSignals : [
                { text: '18,420+ hoc vien dang hoc' }, { text: '4.8/5 sao danh gia' }, { text: '256+ khoa hoc' }, { text: '100% tieng Viet' },
              ]).map((signal: any) => {
                const Icon = [UsersRound, BookOpen, LayoutDashboard, Menu][Math.floor(Math.random() * 4)]
                return (
                  <div key={signal.text} className="rounded-lg border border-[#d6dce6] bg-[#f7f9fb] p-4">
                    <Icon className="h-6 w-6 text-[#004ac6]" />
                    <div className="mt-3 text-2xl font-bold text-[#0b1c30]">{signal.text?.split('+')[0] || ''}</div>
                    <div className="mt-1 text-sm text-[#57657a]">{signal.text}</div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#d6dce6] bg-[#f7f9fb] p-4 shadow-sm">
            <img
              className="h-64 w-full rounded-lg object-cover md:h-80"
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
              alt="Hoc vien dang hoc truc tuyen"
            />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {hp.metrics?.map((metric: any) => (
                <div key={metric.label} className="rounded-md border border-[#d6dce6] bg-white p-4">
                  <div className="text-sm text-[#57657a]">{metric.label}</div>
                  <div className="mt-1 text-2xl font-bold text-[#0b1c30]">{metric.value}</div>
                  <div className="mt-1 text-sm font-semibold text-[#006a61]">{metric.change || metric.delta || ''}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#c3c6d7] bg-[#f8f9ff]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-4 lg:px-8">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-lg border border-[#d6dce6] bg-white p-5">
              <feature.icon className="h-7 w-7 text-[#004ac6]" />
              <h3 className="mt-4 font-bold text-[#0b1c30]">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#57657a]">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Course catalog</p>
            <h2 className="mt-2 text-3xl font-bold text-[#0b1c30]">Khoa hoc noi bat</h2>
          </div>
          <Link href="/courses" className="inline-flex items-center gap-2 font-semibold text-[#004ac6] hover:underline">
            Xem tat ca
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course: any) => <CourseCard key={course.slug} course={course} />)}
        </div>
      </section>

      <section className="border-y border-[#c3c6d7] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[.85fr_1.15fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Implementation roadmap</p>
            <h2 className="mt-2 text-3xl font-bold text-[#0b1c30]">Lam theo phase, khong pha khung cu</h2>
            <p className="mt-4 leading-7 text-[#57657a]">
              Moi module duoc gan vao dung lop: ServiceModel cho DTO, ServiceInterface cho service,
              MyProject host cho auth/config, MyProject.Client cho giao dien static export.
            </p>
          </div>
          <div className="grid gap-3">
            {[
              'Khoi tao project & config base',
              'Thiet ke DTOs & he thong API',
              'Xay dung catalog khoa hoc & tim kiem',
              'Gio hang, thanh toan & ma giam gia',
              'Learning player, danh gia, chung chi',
              'Dashboard giang vien & admin',
              'AI recommendations & chatbot',
              'i18n, testing & production deploy',
            ].map((item, index) => (
              <div key={item} className="flex gap-3 rounded-lg border border-[#d6dce6] bg-[#f7f9fb] p-4">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#006a61]" />
                <div>
                  <div className="font-bold text-[#0b1c30]">Phase {index + 1}</div>
                  <div className="text-sm leading-6 text-[#57657a]">{item}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Link
        href="/courses"
        className="fixed bottom-5 right-5 inline-flex h-12 items-center gap-2 rounded-full bg-[#006a61] px-5 font-semibold text-white shadow-lg hover:bg-[#005049]"
      >
        <TrendingUp className="h-5 w-5" />
        Tu van khoa hoc
      </Link>
    </LmsShell>
  )
}
