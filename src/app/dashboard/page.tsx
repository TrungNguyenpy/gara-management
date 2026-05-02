"use client"

import { ClipboardList } from "lucide-react"
import { useDashboardData } from "./hooks/useDashboardData"
import StatsGrid from "./components/StatsGrid"
import RecentPhieu from "./components/RecentPhieu"
import DebtAlert from "./components/DebtAlert"
import RevenueChart from "./components/RevenueChart"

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
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-10 font-sans">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <ClipboardList className="text-blue-600 w-8 h-8" />
            Tổng quan hệ thống Gara
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Chào buổi sáng! Đây là những gì đang diễn ra hôm nay.
          </p>
        </div>
        <a
          href="/dashboard/phieu"
          className="bg-blue-600 text-white px-5 py-3 rounded-2xl font-black text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all"
        >
          + Lập phiếu mới
        </a>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* 3 thẻ thống kê */}
          <StatsGrid
            totalXe={totalXe}
            doanhThuHomNay={doanhThuHomNay}
            doanhThuChange={doanhThuChange}
            soPhieuHomNay={soPhieuHomNay}
            phieuChange={phieuChange}
          />

          {/* Biểu đồ + Phiếu gần nhất + Cảnh báo nợ */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Biểu đồ doanh thu - chiếm 2/3 */}
            <div className="lg:col-span-2">
              <RevenueChart data={revenueByMonth} />
            </div>

            {/* Cảnh báo nợ - chiếm 1/3 */}
            <div className="lg:col-span-1">
              <DebtAlert data={debtXe} />
            </div>

            {/* Phiếu gần nhất - full width */}
            <div className="lg:col-span-3">
              <RecentPhieu data={recentPhieu} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}