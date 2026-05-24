'use client'

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  UserRound,
  Heart,
  Bell,
  ShoppingCart,
  Newspaper,
  X,
} from "lucide-react"
import { useAuth } from "@servicestack/react"

const navItems = [
  { href: "/courses", label: "Khoa hoc" },
  { href: "/learn", label: "Dang hoc" },
  { href: "/student/dashboard", label: "Hoc vien" },
  { href: "/instructor", label: "Giang vien" },
  { href: "/blog", label: "Blog" },
]

export default function LmsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30]">
      <header className="sticky top-0 z-50 border-b border-[#c3c6d7] bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-[#004ac6]">
            <GraduationCap className="h-7 w-7" />
            <span className="text-xl">DaiViet Learn</span>
          </Link>

          <div className="hidden min-w-0 flex-1 items-center rounded-lg border border-[#c3c6d7] bg-[#f7f9fb] px-3 py-2 lg:flex">
            <Search className="mr-2 h-4 w-4 shrink-0 text-[#737686]" />
            <Link href="/search" className="truncate text-sm text-[#606575]">Search for courses, skills, or mentors...</Link>
          </div>

          <nav className="ml-auto hidden items-center gap-1 md:flex">
            {[...navItems, ...(isAuthenticated && user?.roles?.includes('Admin') ? [{ href: "/admin", label: "Quan tri" }] : [])].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "rounded-md px-3 py-2 text-sm font-semibold transition-colors",
                  isActive(item.href)
                    ? "border-b-2 border-[#004ac6] text-[#004ac6]"
                    : "text-[#434655] hover:bg-[#e6e8ea] hover:text-[#004ac6]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/wishlist"
              className="hidden rounded-full p-2 text-[#606575] transition-colors hover:bg-[#f2f4f6] hover:text-[#004ac6] lg:inline-flex"
              aria-label="Favorites"
            >
              <Heart className="h-5 w-5" />
            </Link>
            <Link
              href="/cart"
              className="hidden rounded-full p-2 text-[#606575] transition-colors hover:bg-[#f2f4f6] hover:text-[#004ac6] lg:inline-flex"
              aria-label="Cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </Link>
            <div className="relative hidden lg:inline-flex">
              <button
                type="button"
                onClick={() => setShowNotifications(!showNotifications)}
                className="rounded-full p-2 text-[#606575] transition-colors hover:bg-[#f2f4f6] hover:text-[#004ac6]"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
              </button>
              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-72 rounded-lg border border-[#c3c6d7] bg-white shadow-lg">
                  <div className="border-b border-[#c3c6d7] px-4 py-3 text-sm font-bold">Thong bao</div>
                  <div className="p-4 text-sm text-[#57657a]">Khong co thong bao moi</div>
                </div>
              )}
            </div>
            {isAuthenticated && user ? (
              <div className="relative hidden lg:inline-flex">
                <button
                  type="button"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#dbe1ff] text-sm font-bold text-[#003ea8] transition-colors hover:bg-[#c3d0ff]"
                >
                  {(user.displayName || user.userName || 'U').toString().charAt(0).toUpperCase()}
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-[#c3c6d7] bg-white shadow-lg z-50">
                    <div className="border-b border-[#c3c6d7] px-4 py-3 text-sm"><span className="font-bold">{user.displayName || user.userName}</span></div>
                    <div className="p-2">
                      <Link href="/profile" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#434655] hover:bg-[#f2f4f6]"><UserRound className="h-4 w-4" /> Ho so</Link>
                      <Link href="/orders" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#434655] hover:bg-[#f2f4f6]"><ShoppingCart className="h-4 w-4" /> Don hang</Link>
                      <Link href="/learn" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#434655] hover:bg-[#f2f4f6]"><BookOpen className="h-4 w-4" /> Khoa hoc</Link>
                      <hr className="my-1 border-[#c3c6d7]" />
                      <Link href="/admin" onClick={() => { setShowUserMenu(false); }} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#434655] hover:bg-[#f2f4f6]"><ShieldCheck className="h-4 w-4" /> Quan tri</Link>
                      <button onClick={() => { setShowUserMenu(false); import("@/lib/auth").then(m => m.appAuth().signOut('/')).catch(() => { localStorage.removeItem('lms_mock_auth'); window.location.href = '/' }) }} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#ba1a1a] hover:bg-[#ffdad6]"><LogOut className="h-4 w-4" /> Dang xuat</button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden items-center gap-2 lg:flex">
                <Link href="/signup" className="inline-flex h-10 items-center gap-2 rounded-md border border-[#c3c6d7] px-4 text-sm font-semibold text-[#434655] transition-colors hover:bg-[#f2f4f6]">
                  Dang ky
                </Link>
                <Link href="/signin" className="inline-flex h-10 items-center gap-2 rounded-md bg-[#004ac6] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#003ea8]">
                  <UserRound className="h-4 w-4" />
                  Dang nhap
                </Link>
              </div>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#c3c6d7] text-[#434655] transition-colors hover:bg-[#f2f4f6] md:hidden"
              aria-label="Open navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="border-t border-[#c3c6d7] bg-white px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-2">
              {[...navItems, ...(isAuthenticated && user?.roles?.includes('Admin') ? [{ href: "/admin", label: "Quan tri" }] : [])].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${isActive(item.href) ? "bg-[#dbe1ff] text-[#004ac6]" : "text-[#434655] hover:bg-[#f2f4f6]"}`}
                >
                  {item.label}
                </Link>
              ))}
              <hr className="my-1 border-[#c3c6d7]" />
              {isAuthenticated ? (
                <>
                  <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-[#434655] hover:bg-[#f2f4f6]"><UserRound className="h-4 w-4" /> Ho so ({user?.displayName || user?.userName})</Link>
                  <Link href="/orders" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-[#434655] hover:bg-[#f2f4f6]"><ShoppingCart className="h-4 w-4" /> Don hang</Link>
                  <button onClick={() => { setMobileMenuOpen(false); import("@/lib/auth").then(m => m.appAuth().signOut('/')).catch(() => { localStorage.removeItem('lms_mock_auth'); window.location.href = '/' }) }} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-[#ba1a1a] hover:bg-[#ffdad6]"><LogOut className="h-4 w-4" /> Dang xuat</button>
                </>
              ) : (
                <>
                  <Link href="/signin" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-[#004ac6] hover:bg-[#dbe1ff]"><UserRound className="h-4 w-4" /> Dang nhap</Link>
                  <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-[#434655] hover:bg-[#f2f4f6]">Dang ky</Link>
                </>
              )}
            </nav>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-[#c3c6d7] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm text-[#57657a] md:grid-cols-4 lg:px-8">
          <div>
            <div className="mb-3 flex items-center gap-2 font-bold text-[#004ac6]">
              <BookOpen className="h-5 w-5" />
              DaiViet Learn
            </div>
            Nen tang hoc truc tuyen full-stack tren .NET 10, Next.js 16 va ServiceStack.
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-[#0b1c30]">Khoa hoc</h3>
            <div className="space-y-2">
              <Link href="/courses" className="block hover:text-[#004ac6]">Lap trinh</Link>
              <Link href="/courses" className="block hover:text-[#004ac6]">Marketing</Link>
              <Link href="/courses" className="block hover:text-[#004ac6]">Thiet ke</Link>
              <Link href="/courses" className="block hover:text-[#004ac6]">AI & Data</Link>
            </div>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-[#0b1c30]">Tai khoan</h3>
            <div className="space-y-2">
              <Link href="/profile" className="block hover:text-[#004ac6]">Ho so</Link>
              <Link href="/orders" className="block hover:text-[#004ac6]">Don hang</Link>
              <Link href="/wishlist" className="block hover:text-[#004ac6]">Yeu thich</Link>
              <Link href="/learn" className="block hover:text-[#004ac6]">Hoc tap</Link>
            </div>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-[#0b1c30]">Lien ket</h3>
            <div className="space-y-2">
              <Link href="/blog" className="block hover:text-[#004ac6]">Blog</Link>
              <Link href="/instructor" className="block hover:text-[#004ac6]">Giang vien</Link>
              <Link href="/admin" className="block hover:text-[#004ac6]">Quan tri</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-[#e0e3e5] px-4 py-5 text-center text-xs text-[#737686]">
          &copy; 2026 DaiViet Learn. Tat ca quyen duoc bao luu.
        </div>
      </footer>
    </div>
  )
}
