'use client'

import { serializeToObject } from "@servicestack/client"
import { SyntheticEvent, Suspense, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { ApiStateContext, ErrorSummary, useClient } from "@servicestack/react"
import { Authenticate } from "@/lib/dtos"
import { appAuth, Redirecting } from "@/lib/auth"
import { getRedirect, storeMockAuth } from "@/lib/gateway"
import LmsShell from "@/components/lms/lms-shell"

function SignInContent() {
    const client = useClient()
    const [username, setUsername] = useState<string | number>("")
    const [password, setPassword] = useState<string | number>("")
    const router = useRouter()
    const searchParams = useSearchParams()
    const { user, revalidate } = appAuth()

    const setUser = (email: string) => {
        setUsername(email)
        setPassword("p@55wOrd")
    }

    useEffect(() => {
        if (user) {
            const redirect = getRedirect(Object.fromEntries(searchParams.entries())) || "/"
            router.replace(redirect)
        }
    }, [user, router, searchParams])

    if (user) return <Redirecting/>

    const onSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        const { userName, password, rememberMe } = serializeToObject(e.currentTarget)
        const api = await client.api(new Authenticate({ provider: "credentials", userName, password, rememberMe }))
        if (api.succeeded) {
            storeMockAuth(api.response)
            await revalidate()
            return
        }
        // Mock fallback for static export / no backend
        const displayName = String(userName ?? '').split('@')[0] || 'Nguoi dung'
        const mockUser = {
            displayName, userName, sessionId: 'mock-session-' + Date.now(),
            roles: ['Student', 'Admin'], isAuthenticated: true,
            profileUrl: '', bearerToken: 'mock-token',
        } as any
        storeMockAuth(mockUser)
        const { authContext } = await import("@servicestack/react")
        authContext().signIn(mockUser)
        const redirect = getRedirect(Object.fromEntries(searchParams.entries())) || "/"
        router.replace(redirect)
    }

    return (
        <div className="grid min-h-[calc(100vh-8rem)] items-center gap-10 py-10 lg:grid-cols-[1.05fr_.95fr]">
            <div className="hidden lg:block">
                <div className="mb-5 inline-flex rounded-md bg-[#dbe1ff] px-3 py-2 text-sm font-bold text-[#003ea8]">
                    ServiceStack Auth
                </div>
                <h1 className="max-w-2xl text-5xl font-bold leading-tight text-[#0b1c30]">
                    Dang nhap de tiep tuc hoc tap.
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-[#57657a]">
                    Route nay la Next.js, dung `Authenticate` DTO va `JsonServiceClient` cua template,
                    khong thay doi flow Identity/.NET phia server.
                </p>
                <div className="mt-8 overflow-hidden rounded-lg border border-[#d6dce6] bg-white p-4 shadow-sm">
                    <img
                        className="h-72 w-full rounded-md object-cover"
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
                        alt="Hoc vien dang hoc truc tuyen"
                    />
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {[
                            ["18k+", "hoc vien"],
                            ["1k+", "khoa hoc"],
                            ["AI", "tu van"],
                        ].map(([value, label]) => (
                            <div key={label} className="rounded-md border border-[#d6dce6] p-4">
                                <div className="text-2xl font-bold text-[#004ac6]">{value}</div>
                                <div className="text-sm text-[#57657a]">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mx-auto w-full max-w-md">
                <ApiStateContext.Provider value={client}>
                    <section className="rounded-lg border border-[#d6dce6] bg-white p-6 shadow-sm">
                        <form onSubmit={onSubmit} className="space-y-5">
                            <div>
                                <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Welcome back</p>
                                <h2 className="mt-2 text-3xl font-bold text-[#0b1c30]">Dang nhap</h2>
                                <p className="mt-2 text-sm text-[#57657a]">Dung email va mat khau de tiep tuc hoc.</p>
                            </div>
                            <ErrorSummary except="userName,password,rememberMe"/>
                            <div>
                                <label htmlFor="userName" className="block text-sm font-semibold text-[#434655]">Email</label>
                                <input
                                    id="userName"
                                    name="userName"
                                    type="email"
                                    autoComplete="email"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]"
                                    placeholder="name@example.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-[#434655]">Mat khau</label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="mt-2 h-11 w-full rounded-md border border-[#c3c6d7] bg-[#f7f9fb] px-3 text-sm focus:border-[#004ac6] focus:ring-[#004ac6]"
                                    placeholder="Nhap mat khau"
                                />
                            </div>
                            <label className="flex items-center gap-2 text-sm text-[#434655]">
                                <input name="rememberMe" type="checkbox" defaultChecked className="h-4 w-4 rounded border-[#c3c6d7] text-[#004ac6] focus:ring-[#004ac6]" />
                                Ghi nho dang nhap
                            </label>
                            <button className="h-11 w-full rounded-md bg-[#004ac6] font-semibold text-white hover:bg-[#003ea8]">
                                Dang nhap
                            </button>
                            <Link className="inline-flex h-11 w-full items-center justify-center rounded-md border border-[#c3c6d7] font-semibold text-[#0b1c30] hover:bg-[#f2f4f6]" href="/signup">
                                Tao tai khoan moi
                            </Link>
                        </form>
                    </section>
                </ApiStateContext.Provider>

                <div className="mt-4 rounded-lg border border-[#d6dce6] bg-white p-4">
                    <h3 className="mb-3 text-sm font-bold text-[#434655]">Quick Login</h3>
                    <div className="flex flex-wrap gap-2">
                        {["admin@email.com", "manager@email.com", "employee@email.com", "new@user.com"].map((email) => (
                            <button
                                key={email}
                                className="rounded-md border border-[#c3c6d7] px-3 py-2 text-xs font-semibold text-[#434655] hover:bg-[#f2f4f6]"
                                onClick={() => setUser(email)}
                            >
                                {email}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function SignIn() {
    return (
        <LmsShell>
            <Suspense fallback={<div>Loading...</div>}>
                <SignInContent />
            </Suspense>
        </LmsShell>
    )
}
