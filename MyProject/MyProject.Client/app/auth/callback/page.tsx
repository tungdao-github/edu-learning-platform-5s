"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"

export default function AuthCallbackPage() {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus("success")
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <LmsShell>
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-20">
        {status === "loading" && (
          <div className="text-center">
            <div className="mx-auto mb-6 h-12 w-12 animate-spin rounded-full border-4 border-[#c3c6d7] border-t-[#004ac6]" />
            <h1 className="text-2xl font-bold text-[#0b1c30]">Dang xac thuc...</h1>
            <p className="mt-2 text-[#57657a]">Vui long cho trong khi chung toi hoan tat qua trinh xac thuc tai khoan cua ban.</p>
          </div>
        )}
        {status === "success" && (
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#e6f7f5]">
              <span className="material-symbols-outlined text-4xl text-[#006a61]">check_circle</span>
            </div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Xac thuc thanh cong!</h1>
            <p className="mt-2 text-[#57657a]">Tai khoan cua ban da duoc xac thuc. Ban se duoc chuyen huong trong giay lat.</p>
            <div className="mt-8 flex justify-center gap-2">
              <span className="h-2 w-2 animate-bounce rounded-full bg-[#004ac6]" style={{ animationDelay: "0ms" }} />
              <span className="h-2 w-2 animate-bounce rounded-full bg-[#004ac6]" style={{ animationDelay: "150ms" }} />
              <span className="h-2 w-2 animate-bounce rounded-full bg-[#004ac6]" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
        {status === "error" && (
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#ffdad6]">
              <span className="material-symbols-outlined text-4xl text-[#ba1a1a]">error</span>
            </div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Xac thuc that bai</h1>
            <p className="mt-2 text-[#57657a]">Da co loi xay ra trong qua trinh xac thuc. Vui long thu lai sau.</p>
          </div>
        )}
      </div>
    </LmsShell>
  )
}
