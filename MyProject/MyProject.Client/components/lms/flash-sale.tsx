"use client"

import { useEffect, useState } from "react"
import { Clock, Zap } from "lucide-react"

interface FlashSaleProps {
  endTime?: string
  price: number
  originalPrice: number
}

export default function FlashSale({ endTime = "2026-06-01T00:00:00", price, originalPrice }: FlashSaleProps) {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 })
  const [ended, setEnded] = useState(false)

  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, new Date(endTime).getTime() - Date.now())
      if (diff <= 0) { setEnded(true); return }
      setTimeLeft({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [endTime])

  if (ended) return null

  const discount = Math.round((1 - price / originalPrice) * 100)

  return (
    <div className="animate-pulse rounded-lg bg-gradient-to-r from-[#ba1a1a] to-[#ff6b6b] p-4 text-white shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 fill-white" />
          <span className="font-bold">Flash Sale</span>
          <span className="rounded bg-white/20 px-2 py-0.5 text-sm font-bold">-{discount}%</span>
        </div>
        <div className="flex items-center gap-1 text-sm font-bold">
          <Clock className="h-4 w-4" />
          <span>{String(timeLeft.h).padStart(2, "0")}:{String(timeLeft.m).padStart(2, "0")}:{String(timeLeft.s).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  )
}
