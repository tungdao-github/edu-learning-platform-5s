"use client"

import { useState } from "react"
import LmsShell from "@/components/lms/lms-shell"

export default function Security2faPage() {
  const [is2faEnabled, setIs2faEnabled] = useState(true)

  return (
    <LmsShell>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0b1c30]">Security & 2FA Configuration</h1>
          <p className="text-sm text-[#434655]">Manage platform-wide security protocols</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#0b1c30]">Two-Factor Authentication</h3>
                  <p className="text-sm text-[#434655]">Require 2FA for all admin accounts</p>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" checked={is2faEnabled} onChange={() => setIs2faEnabled(!is2faEnabled)} className="peer sr-only" />
                  <div className="peer h-7 w-12 rounded-full bg-[#c3c6d7] after:absolute after:left-[4px] after:top-[4px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:bg-[#004ac6] peer-checked:after:translate-x-5" />
                </label>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-medium text-[#434655]">Allowed Methods</p>
                {[
                  { id: "app", label: "Authenticator App", badge: "Recommended", checked: true },
                  { id: "sms", label: "SMS Code", checked: true },
                  { id: "email", label: "Email Code", checked: false },
                ].map((m) => (
                  <label key={m.id} className="flex items-center justify-between rounded-lg border border-[#c3c6d7]/50 p-3">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked={m.checked} className="text-[#004ac6] rounded" />
                      <span className="text-sm text-[#0b1c30]">{m.label}</span>
                    </div>
                    {m.badge && <span className="rounded bg-[#006a61]/10 px-2 py-0.5 text-xs text-[#006a61]">{m.badge}</span>}
                  </label>
                ))}
              </div>
              <button className="mt-4 rounded-lg border border-[#c3c6d7] px-4 py-2 text-sm text-[#434655] hover:bg-[#e5eeff]">Setup Backup Codes</button>
            </div>

            <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
              <h3 className="mb-6 text-lg font-bold text-[#0b1c30]">Password Policy</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#434655]">Minimum Length</label>
                  <select className="w-full rounded-lg border border-[#c3c6d7] bg-white p-2.5 text-sm">
                    <option>8 characters</option><option>12 characters</option><option selected>16 characters</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#434655]">Expiration</label>
                  <select className="w-full rounded-lg border border-[#c3c6d7] bg-white p-2.5 text-sm">
                    <option>90 days</option><option selected>180 days</option><option>Never</option>
                  </select>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                <p className="text-sm font-medium text-[#434655]">Complexity Requirements</p>
                {["Uppercase letters", "Numbers", "Special characters"].map((r) => (
                  <label key={r} className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="text-[#004ac6] rounded" />
                    <span className="text-sm text-[#0b1c30]">{r}</span>
                  </label>
                ))}
              </div>
              <button className="mt-6 rounded-lg bg-[#004ac6] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#003ea8]">Save Configuration Changes</button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
              <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Session Management</h3>
              <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-[#434655]">Idle Timeout</label>
                <select className="w-full rounded-lg border border-[#c3c6d7] bg-white p-2.5 text-sm">
                  <option>15 minutes</option><option selected>30 minutes</option><option>1 hour</option>
                </select>
              </div>
              <p className="mb-3 text-sm font-medium text-[#434655]">Active Sessions</p>
              {[
                { device: "MacBook Chrome", location: "Current session" },
                { device: "iPhone Safari", location: "Ho Chi Minh City" },
                { device: "Windows PC Edge", location: "Ha Noi" },
              ].map((s) => (
                <div key={s.device} className="mb-2 flex items-center justify-between rounded-lg border border-[#c3c6d7]/30 p-3">
                  <div>
                    <p className="text-sm font-medium text-[#0b1c30]">{s.device}</p>
                    <p className="text-xs text-[#434655]">{s.location}</p>
                  </div>
                  <button className="text-xs text-[#ba1a1a] hover:underline">Revoke</button>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#c3c6d7]/30 bg-white p-6">
              <h3 className="mb-4 text-lg font-bold text-[#0b1c30]">Advanced</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#0b1c30]">IP Whitelisting</p>
                    <p className="text-xs text-[#434655]">Restrict admin access to specific IPs</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input type="checkbox" className="peer sr-only" />
                    <div className="peer h-6 w-11 rounded-full bg-[#c3c6d7] after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:bg-[#004ac6] peer-checked:after:translate-x-5" />
                  </label>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#434655]">Max Login Attempts</label>
                  <div className="flex gap-2">
                    <input type="number" defaultValue={5} className="w-24 rounded-lg border border-[#c3c6d7] bg-white p-2.5 text-sm" />
                    <select className="flex-1 rounded-lg border border-[#c3c6d7] bg-white p-2.5 text-sm">
                      <option>Lockout: 15 min</option><option>Lockout: 30 min</option><option selected>Lockout: 1 hour</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
