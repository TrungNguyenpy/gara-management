"use client"

import { Receipt, Search } from "lucide-react"
import { usePhieuThu } from "./hooks/usePhieuThu"
import PhieuThuForm from "./components/PhieuThuForm"
import XeInfoCard from "./components/XeInfoCard"
import EmptyState from "./components/EmptyState"
import PrintReceiptModal from "./components/PrintReceiptModal"
import PhieuThuTable from "./components/PhieuThuTable"
import { safeNumber } from "@/lib/format"

export default function PhieuThuPage() {
  const {
    xeOptions,
    selectedXe,
    bienso,
    sotien,
    loading,
    isOverDebt,
    isSubmitDisabled,
    printData,
    phieuList,
    search,
    setSearch,
    handleSelectXe,
    setSoTien,
    handleSubmit,
    closePrint,
    handlePrintExisting,
  } = usePhieuThu()

  // Sanitize monetary aggregates — safe even when DB returns null
  const totalThu = phieuList.reduce((s, p) => s + safeNumber(p.soTienThu), 0)
  const totalNo  = phieuList.reduce((s, p) => s + safeNumber(p.tienNoConLai), 0)

  const today = new Date().toDateString()
  const thuHomNay = phieuList
    .filter(p => new Date(p.ngayLap).toDateString() === today)
    .reduce((s, p) => s + safeNumber(p.soTienThu), 0)

  const q = search.toLowerCase()
  const filteredList = phieuList.filter(p =>
    (p.soPhieu    ?? "").toLowerCase().includes(q) ||
    (p.bienso     ?? "").toLowerCase().includes(q) ||
    (p.tenchuxe   ?? "").toLowerCase().includes(q)
  )

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-emerald-50 rounded-md border border-emerald-100">
              <Receipt size={16} className="text-emerald-600" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-900">Phiếu Thu Tiền</h1>
              <p className="text-xs text-slate-500">Ghi nhận thanh toán nợ từ chủ xe</p>
            </div>
          </div>

          {/* Search only — "Lập phiếu thu" removed (form is always visible below) */}
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Tìm mã phiếu, biển số, tên..."
              className="pl-8 pr-3 py-1.5 border border-slate-200 rounded-md text-xs w-56 outline-none focus:ring-2 focus:ring-slate-900/10 bg-slate-50"
            />
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-5 space-y-5">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Tổng phiếu thu"  value={String(phieuList.length)} sub="Tất cả thời gian" />
          <StatCard label="Tổng đã thu"     value={totalThu.toLocaleString("vi-VN") + "đ"} valueClass="text-emerald-600" />
          <StatCard label="Tổng nợ còn lại" value={totalNo.toLocaleString("vi-VN") + "đ"}  valueClass="text-red-500" />
          <StatCard label="Thu hôm nay"     value={thuHomNay > 0 ? thuHomNay.toLocaleString("vi-VN") + "đ" : "—"} valueClass="text-blue-600" />
        </div>

        {/* Form + XeInfo */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">
          <div className="lg:col-span-3">
            <PhieuThuForm
              xeOptions={xeOptions}
              bienso={bienso}
              sotien={sotien}
              loading={loading}
              isOverDebt={!!isOverDebt}
              isSubmitDisabled={isSubmitDisabled}
              onSelectXe={handleSelectXe}
              onChangeSoTien={setSoTien}
              onSubmit={handleSubmit}
            />
          </div>
          <div className="lg:col-span-2">
            {selectedXe
              ? <XeInfoCard xe={selectedXe} sotien={sotien} />
              : <EmptyState />
            }
          </div>
        </div>

        {/* Table */}
        <PhieuThuTable
          phieuList={filteredList}
          onPrint={handlePrintExisting}
        />

      </div>

      {printData && (
        <PrintReceiptModal data={printData} onClose={closePrint} />
      )}

    </div>
  )
}

function StatCard({ label, value, sub, valueClass }: {
  label: string; value: string; sub?: string; valueClass?: string
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg px-4 py-3">
      <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</div>
      <div className={`text-xl font-bold tracking-tight ${valueClass || "text-slate-900"}`}>{value}</div>
      {sub && <div className="text-[11px] text-slate-400 mt-0.5">{sub}</div>}
    </div>
  )
}