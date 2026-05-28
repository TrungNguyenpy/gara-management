"use client"

import { useMemo, useState } from "react"
import { Car, Search, AlertCircle, Plus} from "lucide-react"
import { useXeData } from "./hooks/useXeData"
import XeTable from "./components/XeTable"
import { XeFormModal } from "./components/XeForm"
import XePanel from "./components/XePanel"



export default function XePage() {
  const {
    allData,
    loading,
    hieuXes,
    pagedData,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    debtFilter,
    setDebtFilter,
    form,
    setForm,
    selectedXe,
    setSelectedXe,
    isPanelOpen,
    setIsPanelOpen,
    openDetail,
    handleCreate,
    handleDelete,
    handleSaveUpdate,
  } = useXeData()

  /* Modal state */
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formLoading, setFormLoading] = useState(false)


  const stats = useMemo(() => {
    const total = allData.length
    const withDebt = allData.filter((x) => x.tienno > 0).length
    const totalDebt = allData.reduce((s, x) => s + (x.tienno || 0), 0)
    return { total, withDebt, totalDebt }
  }, [allData])

  const fmtCurrency = (n: number) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(n)

  const handleFormSubmit = async () => {
    setFormLoading(true)
    try {
      await handleCreate()
      setIsFormOpen(false)
    } catch (error: any) {
      alert(error.message || "Không thể tiếp nhận xe. Vui lòng kiểm tra lại giới hạn trong ngày.");
    } finally {
      setFormLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F4]" style={{ fontFamily: "'DM Sans', 'Geist', sans-serif" }}>

      {/* ═══ TOPBAR ═══ */}
      <header className=" border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center gap-3">

          {/* Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-7 h-7 bg-slate-900 rounded-md flex items-center justify-center">
              <Car className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-slate-900 tracking-tight">Quản lý xe</span>
          </div>

          <div className="w-px h-5 bg-slate-200 shrink-0" />

          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Tìm biển số, chủ xe, SĐT..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-8 pl-8 pr-3 text-sm bg-slate-50 border border-slate-200 rounded-md
                focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100
                transition-all placeholder:text-slate-300"
            />
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Add button */}
          <button
            onClick={() => setIsFormOpen(true)}
            className="inline-flex items-center gap-1.5 h-8 px-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Thêm xe
          </button>

     
      

        </div>
      </header>

      {/* ═══ PAGE BODY ═══ */}
      <main className="max-w-screen-xl mx-auto px-6 py-5 space-y-4">

        {/* Stats + Filter */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex items-center gap-5">
            <Stat label="Tổng xe" value={stats.total} />
            <div className="w-px h-4 bg-slate-200" />
            <Stat label="Có nợ" value={stats.withDebt} accent={stats.withDebt > 0 ? "amber" : undefined} />
            <div className="w-px h-4 bg-slate-200" />
            <Stat label="Tổng nợ" value={fmtCurrency(stats.totalDebt)} accent={stats.totalDebt > 0 ? "red" : undefined} />
          </div>

          <div className="ml-auto flex items-center gap-1">
            {(["all", "debt", "clear"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setDebtFilter(f)}
                className={`h-7 px-3 rounded-md text-xs font-medium transition-colors
                  ${debtFilter === f
                    ? "bg-slate-900 text-white"
                    : "bg-white border border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700"}`}
              >
                {f === "all" ? "Tất cả" : f === "debt" ? "Có nợ" : "Không nợ"}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <XeTable
          data={pagedData}
          loading={loading}
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={allData.length}
          onPageChange={setCurrentPage}
          onSelectXe={openDetail}
        />

        {/* Debt alert */}
        {!loading && stats.withDebt > 0 && (
          <div className="flex items-center gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>
              <strong>{stats.withDebt} xe</strong> đang có tổng nợ{" "}
              <strong>{fmtCurrency(stats.totalDebt)}</strong>
              {debtFilter !== "debt" && (
                <button
                  onClick={() => setDebtFilter("debt")}
                  className="ml-2 underline underline-offset-2 hover:text-amber-900 transition-colors"
                >
                  Lọc xem
                </button>
              )}
            </span>
          </div>
        )}
      </main>

      {/* ═══ MODAL: Thêm xe ═══ */}
      <XeFormModal
        open={isFormOpen}
        form={form}
        hieuXes={hieuXes}
        loading={formLoading}
        onChange={setForm}
        onSubmit={handleFormSubmit}
        onClose={() => !formLoading && setIsFormOpen(false)}
      />

      {/* ═══ PANEL: Chi tiết xe ═══ */}
      {isPanelOpen && selectedXe && (
        <XePanel
          xe={selectedXe}
          hieuXes={hieuXes}
          onClose={() => setIsPanelOpen(false)}
          onChange={setSelectedXe}
          onSave={handleSaveUpdate}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}

/* ── Helpers ── */

function Stat({ label, value, accent }: { label: string; value: string | number; accent?: "red" | "amber" }) {
  const color = accent === "red" ? "text-red-600" : accent === "amber" ? "text-amber-600" : "text-slate-900"
  return (
    <div className="flex items-baseline gap-1.5">
      <span className={`text-sm font-bold tabular-nums ${color}`}>{value}</span>
      <span className="text-xs text-slate-400">{label}</span>
    </div>
  )
}

