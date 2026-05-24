'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { storeMockAuth } from "@/lib/gateway"

export default function SignUpPage() {
  const router = useRouter()
  const [ho, setHo] = useState("")
  const [ten, setTen] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<"Student" | "Instructor">("Student")
  const [agreed, setAgreed] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) { setError("Vui long dong y voi dieu khoan su dung"); return }
    if (!ho || !ten || !email || !password) { setError("Vui long dien day du thong tin"); return }
    if (password.length < 8) { setError("Mat khau phai co it nhat 8 ky tu"); return }
    setLoading(true)
    setError("")
    const displayName = `${ho} ${ten}`
    const mockUser = {
      displayName, userName: email, sessionId: 'mock-session-' + Date.now(),
      roles: [role], isAuthenticated: true,
      profileUrl: '', bearerToken: 'mock-token',
    }
    storeMockAuth(mockUser)
    const { authContext } = await import("@servicestack/react")
    authContext().signIn(mockUser)
    router.replace("/")
  }

  const socialLogin = (provider: string) => {
    storeMockAuth({
      displayName: `Nguoi dung ${provider}`, userName: `${provider.toLowerCase()}@user.com`,
      sessionId: 'mock-session-' + Date.now(), roles: ['Student'], isAuthenticated: true,
      profileUrl: '', bearerToken: 'mock-token',
    })
    router.replace("/")
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-lg px-4 py-16">
        <Link href="/" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-[#004ac6] hover:underline"><ArrowLeft className="h-4 w-4" /> Quay lai</Link>
        <div className="rounded-lg border border-[#d6dce6] bg-white p-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-[#0b1c30]">Dang ky</h1>
            <p className="mt-2 text-sm text-[#57657a]">Tao tai khoan de bat dau hoc tap.</p>
          </div>

          <div className="mt-6 grid gap-3">
            <button type="button" onClick={() => socialLogin('Google')} className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#c3c6d7] font-semibold text-[#434655] hover:bg-[#f7f9fb]">
              <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Tiep tuc voi Google
            </button>
            <button type="button" onClick={() => socialLogin('Facebook')} className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#c3c6d7] font-semibold text-[#434655] hover:bg-[#f7f9fb]">
              <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Tiep tuc voi Facebook
            </button>
          </div>

          <div className="my-6 flex items-center gap-3 text-sm text-[#737686]"><div className="h-px flex-1 bg-[#e0e3e5]" />hoac<div className="h-px flex-1 bg-[#e0e3e5]" /></div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="rounded-md bg-[#ffdad6] p-3 text-sm text-[#ba1a1a]">{error}</div>}
            <div className="grid gap-4 md:grid-cols-2">
              <div><label className="block text-sm font-semibold text-[#434655]">Ho</label><input value={ho} onChange={e => setHo(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" placeholder="Dao" required /></div>
              <div><label className="block text-sm font-semibold text-[#434655]">Ten</label><input value={ten} onChange={e => setTen(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" placeholder="Tung" required /></div>
            </div>
            <div><label className="block text-sm font-semibold text-[#434655]">Email</label><input value={email} onChange={e => setEmail(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" type="email" placeholder="name@example.com" required /></div>
            <div><label className="block text-sm font-semibold text-[#434655]">Mat khau</label><input value={password} onChange={e => setPassword(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]" type="password" placeholder="Toi thieu 8 ky tu" required minLength={8} /></div>
            <div>
              <label className="block text-sm font-semibold text-[#434655]">Vai tro</label>
              <div className="mt-2 flex gap-3">
                <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-[#c3c6d7] p-3 text-sm font-semibold hover:bg-[#f7f9fb] has-[:checked]:border-[#004ac6] has-[:checked]:bg-[#dbe1ff] has-[:checked]:text-[#003ea8]">
                  <input type="radio" name="role" checked={role === "Student"} onChange={() => setRole("Student")} className="sr-only" /> Hoc vien
                </label>
                <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-[#c3c6d7] p-3 text-sm font-semibold hover:bg-[#f7f9fb] has-[:checked]:border-[#004ac6] has-[:checked]:bg-[#dbe1ff] has-[:checked]:text-[#003ea8]">
                  <input type="radio" name="role" checked={role === "Instructor"} onChange={() => setRole("Instructor")} className="sr-only" /> Giang vien
                </label>
              </div>
            </div>
            <label className="flex items-start gap-2 text-sm text-[#57657a]">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5 rounded border-[#c3c6d7] text-[#004ac6]" />
              Toi dong y voi <Link href="#" className="text-[#004ac6] hover:underline">dieu khoan su dung</Link>
            </label>
            <button type="submit" disabled={loading} className="h-11 w-full rounded-md bg-[#004ac6] font-semibold text-white hover:bg-[#003ea8] disabled:opacity-60">{loading ? "Dang xu ly..." : "Dang ky"}</button>
            <p className="text-center text-sm text-[#57657a]">Da co tai khoan? <Link href="/signin" className="font-semibold text-[#004ac6] hover:underline">Dang nhap</Link></p>
          </form>
        </div>
      </section>
    </LmsShell>
  )
}
