"use client"

import { useState, useEffect } from "react"
import LmsShell from "@/components/lms/lms-shell"
import { getLoyaltyData, redeemReward } from "@/lib/data-source"

const defaultTiers = [
  { name: "Bronze", min: 0, color: "text-amber-700", bg: "bg-amber-100" },
  { name: "Silver", min: 1000, color: "text-gray-500", bg: "bg-gray-100" },
  { name: "Gold", min: 5000, color: "text-yellow-600", bg: "bg-yellow-100" },
  { name: "Platinum", min: 15000, color: "text-indigo-600", bg: "bg-indigo-100" },
]

export default function LoyaltyPage() {
  const [selectedReward, setSelectedReward] = useState<number | null>(null)
  const [data, setData] = useState<any>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const r = await getLoyaltyData()
      if (r.succeeded) setData(r.response)
      setLoading(false)
    })()
  }, [])

  const currentPoints = data?.points ?? 2450
  const tiers = data?.tiers ?? defaultTiers
  const rewards = data?.rewards ?? []
  const history = data?.history ?? []

  const findCurrentTier = () => {
    let idx = 0
    for (let i = tiers.length - 1; i >= 0; i--) {
      if (currentPoints >= tiers[i].min) { idx = i; break }
    }
    return idx
  }
  const currentTierIndex = findCurrentTier()
  const currentTier = tiers[currentTierIndex]
  const nextTier = tiers[currentTierIndex + 1]
  const pointsToNext = nextTier ? nextTier.min - currentPoints : 0
  const tierProgress = nextTier
    ? ((currentPoints - currentTier.min) / (nextTier.min - currentTier.min)) * 100
    : 100

  const handleRedeem = async (rewardId: number) => {
    const r = await redeemReward(rewardId)
    if (r.succeeded) {
      setSelectedReward(rewardId)
      showToast('Da doi thuong thanh cong!')
    }
  }

  return (
    <LmsShell>
      <div className="mx-auto max-w-6xl py-8">
        {toast && <div className="mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]">{toast}</div>}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0b1c30]">Loyalty Program</h1>
          <p className="text-sm text-[#434655]">Earn points, unlock tiers, and redeem rewards</p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-[#434655]">Dang tai...</div>
        ) : (
          <>
            <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-[#c3c6d7] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-3xl text-[#004ac6]">monetization_on</span>
                  <div>
                    <p className="text-xs text-[#434655]">Current Balance</p>
                    <p className="text-3xl font-bold text-[#0b1c30]">{currentPoints.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-[#c3c6d7] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined text-3xl ${currentTier?.color || 'text-amber-700'}`}>verified</span>
                  <div>
                    <p className="text-xs text-[#434655]">Current Tier</p>
                    <p className={`text-2xl font-bold ${currentTier?.color || 'text-amber-700'}`}>{currentTier?.name || 'Bronze'}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-[#c3c6d7] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-3xl text-[#006a61]">trending_up</span>
                  <div>
                    <p className="text-xs text-[#434655]">Points Earned</p>
                    <p className="text-3xl font-bold text-[#006a61]">{currentPoints.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-6 rounded-xl border border-[#c3c6d7] bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-sm font-bold text-[#0b1c30]">Tier Progress</h2>
              <div className="mb-4 flex items-center justify-between text-xs text-[#434655]">
                <span>{currentTier?.name || 'Bronze'}</span>
                {nextTier && <span>{pointsToNext.toLocaleString()} points needed for {nextTier.name}</span>}
                <span>{nextTier?.name ?? "Max"}</span>
              </div>
              <div className="mb-2 h-3 overflow-hidden rounded-full bg-[#d3e4fe]">
                <div className="h-full rounded-full bg-gradient-to-r from-[#004ac6] to-[#006a61] transition-all" style={{ width: `${Math.min(tierProgress, 100)}%` }} />
              </div>
              <div className="flex justify-between text-xs text-[#434655]">
                <span>{currentPoints.toLocaleString()} pts</span>
                {nextTier && <span>{nextTier.min.toLocaleString()} pts</span>}
              </div>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div>
                <h2 className="mb-4 text-sm font-bold text-[#0b1c30]">Available Rewards</h2>
                <div className="space-y-3">
                  {rewards.map((reward: any) => (
                    <div key={reward.id} className="rounded-xl border border-[#c3c6d7] bg-white p-4 shadow-sm transition-all hover:border-[#004ac6]/30">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8edff]">
                          <span className="material-symbols-outlined text-[#004ac6]">card_giftcard</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-bold text-[#0b1c30]">{reward.name}</h3>
                          <p className="text-xs text-[#434655]">{reward.desc || reward.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-[#004ac6]">{reward.points?.toLocaleString() || 0} pts</p>
                          <button
                            onClick={() => handleRedeem(reward.id)}
                            disabled={currentPoints < (reward.points || 0) || selectedReward === reward.id}
                            className={`mt-1 rounded px-3 py-1 text-xs font-semibold ${
                              currentPoints >= (reward.points || 0) && selectedReward !== reward.id
                                ? "bg-[#004ac6] text-white hover:bg-[#003ea8]"
                                : "bg-[#e6e8ea] text-[#737686] cursor-not-allowed"
                            }`}
                          >
                            {selectedReward === reward.id ? "Redeemed!" : "Redeem"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-4 text-sm font-bold text-[#0b1c30]">Points History</h2>
                <div className="overflow-hidden rounded-xl border border-[#c3c6d7] bg-white">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#c3c6d7] bg-[#f8f9ff]">
                      <tr>
                        <th className="px-4 py-3 font-semibold text-[#0b1c30]">Date</th>
                        <th className="px-4 py-3 font-semibold text-[#0b1c30]">Description</th>
                        <th className="px-4 py-3 font-semibold text-[#0b1c30]">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.map((entry: any, i: number) => (
                        <tr key={i} className="border-b border-[#eef0f5] last:border-0 hover:bg-[#f8f9ff]/50">
                          <td className="px-4 py-3 text-xs text-[#434655]">{entry.date}</td>
                          <td className="px-4 py-3 text-[#0b1c30]">{entry.action || entry.description}</td>
                          <td className={`px-4 py-3 font-medium ${(entry.points || 0) > 0 ? "text-[#006a61]" : "text-[#ba1a1a]"}`}>
                            {(entry.points || 0) > 0 ? "+" : ""}{(entry.points || 0).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </LmsShell>
  )
}
