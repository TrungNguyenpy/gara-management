"use client"

import { Plus } from "lucide-react"
import { useDashboardData } from "./hooks/useDashboardData"
import StatsGrid from "./components/StatsGrid"
import RecentPhieu from "./components/RecentPhieu"
import DebtAlert from "./components/DebtAlert"
import RevenueChart from "./components/RevenueChart"

// Format today's date in Vietnamese
function getTodayLabel() {
  return new Date().toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default function DashboardPage() {
  const {
    loading,
    totalXe,
    doanhThuHomNay, doanhThuChange,
    soPhieuHomNay, phieuChange,
    recentPhieu,
    debtXe,
    revenueByMonth,
  } = useDashboardData()

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── Page Header ── */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

          {/* Left: title + date */}
          <div>
            <h1 className="text-sm font-bold text-slate-900">Dashboard</h1>
            <p className="text-[11px] text-slate-400 capitalize">{getTodayLabel()}</p>
          </div>

          {/* Right: quick action */}
          <a
            href="/dashboard/phieu"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-black text-white rounded-md text-xs font-semibold transition-colors"
          >
            <Plus size={13} /> Lập phiếu mới
          </a>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="max-w-7xl mx-auto px-6 py-5">

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-5 h-5 border-2 border-slate-200 border-t-slate-600 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-5">

            {/* KPI strip */}
            <StatsGrid
              totalXe={totalXe}
              doanhThuHomNay={doanhThuHomNay}
              doanhThuChange={doanhThuChange}
              soPhieuHomNay={soPhieuHomNay}
              phieuChange={phieuChange}
            />

            {/* Analytics row: chart 2/3 + debt panel 1/3 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2">
                <RevenueChart data={revenueByMonth} />
              </div>
              <div className="lg:col-span-1">
                <DebtAlert data={debtXe} />
              </div>
            </div>

            {/* Recent activity — full width */}
            <RecentPhieu data={recentPhieu} />

          </div>
        )}
      </div>
    </div>
  )
}