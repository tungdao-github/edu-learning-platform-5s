'use client'

import Link from "next/link"
import { ArrowRight, LayoutDashboard } from "lucide-react"
import { useAuth } from "@servicestack/react"

export default function DashboardLink() {
  const { user, isAuthenticated } = useAuth()
  const isAdmin = isAuthenticated && user?.roles?.includes('Admin')
  const isInstructor = isAuthenticated && user?.roles?.includes('Instructor')
  let href = '/signin'
  let label = 'Dang nhap'
  if (isAdmin) { href = '/admin'; label = 'Quan tri' }
  else if (isInstructor) { href = '/instructor'; label = 'Giang vien' }
  else if (isAuthenticated) { href = '/profile'; label = 'Ho so' }

  return (
    <Link href={href} className="inline-flex h-11 items-center gap-2 rounded-md border border-[#c3c6d7] px-5 font-semibold text-[#0b1c30] hover:bg-[#f2f4f6]">
      <LayoutDashboard className="h-5 w-5" />
      {label}
      <ArrowRight className="h-4 w-4" />
    </Link>
  )
}
