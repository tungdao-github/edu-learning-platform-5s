"use client"

import { useState, useRef, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"

type MessageRole = "user" | "assistant"

type ChatMessage = {
  id: number
  role: MessageRole
  content: string
  timestamp: Date
}

type Conversation = {
  id: number
  title: string
  lastMessage: string
  updatedAt: Date
}

const mockMessages: ChatMessage[] = [
  { id: 1, role: "assistant", content: "Xin chao! Toi la tro ly AI cua DaiViet Learn. Toi co the giup gi cho ban hom nay?", timestamp: new Date(Date.now() - 3600000) },
  { id: 2, role: "user", content: "Toi muon tim khoa hoc lap trinh React cho nguoi moi bat dau", timestamp: new Date(Date.now() - 3500000) },
  { id: 3, role: "assistant", content: "Toi goi y ban khoa hoc 'React cho nguoi moi' voi gia uu dai 299.000d. Khoa hoc co 48 bai hoc, thoi luong 12 gio, duoc danh gia 4.8 sao.", timestamp: new Date(Date.now() - 3400000) },
  { id: 4, role: "user", content: "Co uu dai gi khong?", timestamp: new Date(Date.now() - 3300000) },
  { id: 5, role: "assistant", content: "Hien tai dang co flash sale giam 70% cho khoa hoc nay. Ban co the dang ky ngay de nhan uu dai. Ngoai ra, neu ban dang ky them khoa 'TypeScript Mastery' se duoc giam them 10%!", timestamp: new Date(Date.now() - 3200000) },
]

const mockConversations: Conversation[] = [
  { id: 1, title: "Tu van khoa hoc React", lastMessage: "Cam on ban da tu van!", updatedAt: new Date(Date.now() - 86400000) },
  { id: 2, title: "Ho tro thanh toan", lastMessage: "Da thanh toan thanh cong", updatedAt: new Date(Date.now() - 172800000) },
  { id: 3, title: "Thac mac ve chung chi", lastMessage: "Khi nao co chung chi vay?", updatedAt: new Date(Date.now() - 259200000) },
  { id: 4, title: "Gioi thieu khoa hoc", lastMessage: "Cam on nhieu!", updatedAt: new Date(Date.now() - 345600000) },
]

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages)
  const [input, setInput] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeConv, setActiveConv] = useState(1)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    const newMsg: ChatMessage = {
      id: messages.length + 1,
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, newMsg])
    setInput("")

    setTimeout(() => {
      const reply: ChatMessage = {
        id: messages.length + 2,
        role: "assistant",
        content: "Cam on cau hoi cua ban! Toi dang xu ly va se phan hoi som nhat.",
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, reply])
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatTime = (d: Date) => {
    return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <LmsShell>
      <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-7xl">
        <div className={`fixed inset-y-16 left-0 z-30 w-72 border-r border-[#c3c6d7] bg-white transition-transform md:relative md:inset-y-0 md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between border-b border-[#c3c6d7] p-4">
            <h2 className="font-bold text-[#0b1c30]">Lich su tro chuyen</h2>
            <button onClick={() => setSidebarOpen(false)} className="text-[#737686] hover:text-[#004ac6] md:hidden">
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
          <div className="space-y-1 p-2">
            {mockConversations.map(conv => (
              <button key={conv.id} onClick={() => setActiveConv(conv.id)}
                className={`w-full rounded-lg px-3 py-3 text-left text-sm transition-colors ${activeConv === conv.id ? "bg-[#dbe1ff] text-[#003ea8]" : "text-[#434655] hover:bg-[#f2f4f6]"}`}>
                <div className="font-semibold">{conv.title}</div>
                <div className="mt-0.5 truncate text-xs text-[#737686]">{conv.lastMessage}</div>
              </button>
            ))}
          </div>
          <div className="border-t border-[#c3c6d7] p-3">
            <button className="flex w-full items-center justify-center gap-2 rounded-md border border-[#c3c6d7] py-2 text-sm font-semibold text-[#004ac6] hover:bg-[#f2f4f6]">
              <span className="material-symbols-outlined text-lg">add</span>
              Tro chuyen moi
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col bg-[#f8f9ff]">
          <div className="flex items-center gap-3 border-b border-[#c3c6d7] bg-white px-6 py-4">
            <button onClick={() => setSidebarOpen(true)} className="text-[#737686] hover:text-[#004ac6] md:hidden">
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#004ac6] text-sm font-bold text-white">
              AI
            </span>
            <div>
              <h3 className="font-bold text-[#0b1c30]">Tro ly AI DaiViet Learn</h3>
              <p className="text-xs text-[#006a61]">Dang hoat dong</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="mx-auto max-w-3xl space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex max-w-[75%] gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${msg.role === "user" ? "bg-[#006a61]" : "bg-[#004ac6]"}`}>
                      {msg.role === "user" ? "U" : "AI"}
                    </div>
                    <div>
                      <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === "user" ? "bg-[#004ac6] text-white" : "border border-[#c3c6d7] bg-white text-[#0b1c30]"}`}>
                        {msg.content}
                      </div>
                      <p className={`mt-1 text-xs text-[#737686] ${msg.role === "user" ? "text-right" : ""}`}>
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>
          </div>

          <div className="border-t border-[#c3c6d7] bg-white px-6 py-4">
            <div className="mx-auto flex max-w-3xl items-end gap-3">
              <div className="relative flex-1">
                <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown} rows={1} placeholder="Nhap tin nhan cua ban..."
                  className="w-full resize-none rounded-xl border border-[#c3c6d7] bg-[#f8f9ff] px-4 py-3 pr-12 text-sm text-[#0b1c30] outline-none placeholder:text-[#737686] focus:border-[#004ac6] focus:ring-1 focus:ring-[#004ac6]" />
                <button onClick={handleSend} disabled={!input.trim()}
                  className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#004ac6] text-white transition-colors hover:bg-[#003ea8] disabled:opacity-50">
                  <span className="material-symbols-outlined text-lg">send</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {sidebarOpen && (
          <div className="fixed inset-0 z-20 bg-black/20 md:hidden" onClick={() => setSidebarOpen(false)} />
        )}
      </div>
    </LmsShell>
  )
}
