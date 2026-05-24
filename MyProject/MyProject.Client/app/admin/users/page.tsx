"use client"

import { useState, useEffect } from "react"
import { Ban, CheckCircle2, Pencil, Search, Trash2, XCircle } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getAdminUsers, deleteAdminUser, banAdminUser } from "@/lib/data-source"

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("Tat ca vai tro")
  const [statusFilter, setStatusFilter] = useState("Tat ca trang thai")
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null)

  useEffect(() => { getAdminUsers().then(r => { if (r.succeeded) setUsers(r.response!); setLoading(false) }) }, [])

  const showToast = (msg: string, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = users.filter(u => {
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false
    if (roleFilter !== "Tat ca vai tro" && u.role !== roleFilter) return false
    if (statusFilter !== "Tat ca trang thai") {
      if (statusFilter === "Hoat dong" && u.status !== "Hoat dong") return false
      if (statusFilter === "Bi khoa" && u.status !== "Bi khoa") return false
    }
    return true
  })

  const handleBan = async (id: number, currentlyBanned: boolean) => {
    const r = await banAdminUser(id, !currentlyBanned)
    if (r.succeeded) {
      setUsers(prev => prev.map(u => u.id === id ? { ...u, status: currentlyBanned ? "Hoat dong" as const : "Bi khoa" as const } : u))
      showToast(currentlyBanned ? 'Da mo khoa nguoi dung' : 'Da khoa nguoi dung')
    }
  }

  const handleDelete = async (id: number) => {
    const r = await deleteAdminUser(id)
    if (r.succeeded) {
      setUsers(prev => prev.filter(u => u.id !== id))
      showToast('Da xoa nguoi dung')
    }
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        {toast && <div className={`mb-4 rounded-lg px-4 py-3 text-sm font-semibold ${toast.type === 'success' ? 'bg-[#86f2e4] text-[#006a61]' : 'bg-[#ffdad6] text-[#ba1a1a]'}`}>{toast.msg}</div>}
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Admin / Nguoi dung</p>
          <h1 className="mt-2 text-3xl font-bold text-[#0b1c30]">Quan ly nguoi dung</h1>
        </div>

        <div className="mb-6 flex gap-3">
          <div className="flex flex-1 items-center rounded-md border border-[#c3c6d7] bg-white px-3">
            <Search className="mr-2 h-4 w-4 text-[#737686]" />
            <input className="h-10 flex-1 border-0 bg-transparent text-sm focus:ring-0" placeholder="Tim theo ten, email..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="rounded-md border border-[#c3c6d7] bg-white px-3 text-sm" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
            <option>Tat ca vai tro</option>
            <option>Hoc vien</option>
            <option>Giang vien</option>
            <option>Admin</option>
          </select>
          <select className="rounded-md border border-[#c3c6d7] bg-white px-3 text-sm" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option>Tat ca trang thai</option>
            <option>Hoat dong</option>
            <option>Bi khoa</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#d6dce6] bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0e3e5] bg-[#f7f9fb] text-left text-[#57657a]">
                <th className="px-5 py-3 font-semibold">Nguoi dung</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Vai tro</th>
                <th className="px-5 py-3 font-semibold">Trang thai</th>
                <th className="px-5 py-3 font-semibold">Khoa hoc</th>
                <th className="px-5 py-3 font-semibold">Ngay tham gia</th>
                <th className="px-5 py-3 font-semibold">Hanh dong</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e0e3e5]">
              {loading ? <tr><td colSpan={7} className="px-5 py-12 text-center text-sm text-[#737686]">Dang tai...</td></tr> : filtered.map((u) => (
                <tr key={u.email} className="hover:bg-[#f7f9fb]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center rounded-full bg-[#dbe1ff] text-sm font-bold text-[#003ea8]">{u.name.slice(0, 1)}</div>
                      <span className="font-semibold text-[#0b1c30]">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-[#57657a]">{u.email}</td>
                  <td className="px-5 py-4">{u.role}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${u.status === "Hoat dong" ? "bg-[#86f2e4] text-[#006a61]" : "bg-[#ffdad6] text-[#ba1a1a]"}`}>
                      {u.status === "Hoat dong" ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {u.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[#57657a]">{u.courses}</td>
                  <td className="px-5 py-4 text-[#57657a]">{u.joined}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <button onClick={() => showToast('Tinh nang dang phat trien')} className="rounded p-1.5 text-[#57657a] hover:bg-[#f2f4f6]"><Pencil className="h-4 w-4" /></button>
                      <button onClick={() => handleBan(u.id, u.status === "Bi khoa")} className="rounded p-1.5 text-[#784b00] hover:bg-[#ffddb8]"><Ban className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(u.id)} className="rounded p-1.5 text-[#ba1a1a] hover:bg-[#ffdad6]"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </LmsShell>
  )
}
