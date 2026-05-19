"use client"

import { useState } from "react"
import { ClipboardList, Plus, Search } from "lucide-react"
import { usePhieuData } from "./hooks/usePhieuData"
import { usePhieuForm } from "./hooks/usePhieuForm"
import PhieuTable from "./components/PhieuTable"
import PhieuForm from "./components/PhieuForm"

export default function PhieuSuaChua() {
  const [formOpen, setFormOpen] = useState(false)
  const [search, setSearch] = useState("")

  const {
    xe, vatTu, tienCong,
    fetchPhieu,
    selectedPhieu, chiTiet, handleSelectPhieu,
    phieuList, pagedPhieu, currentPage, totalPages, setCurrentPage,
  } = usePhieuData()

  const {
    selectedXe, setSelectedXe,
    items, addItem, removeItem, updateItem,
    editingPhieu, isEditing,
    total,
    handleEdit,
    handleSubmit,
    handleUpdate,
    handleCancelEdit,
  } = usePhieuForm(vatTu, tienCong, fetchPhieu)

  const handleOpenAdd = () => {
    handleCancelEdit()
    setFormOpen(true)
  }

  const handleOpenEdit = (phieu: any) => {
    handleEdit(phieu)
    setFormOpen(true)
  }

  const handleClose = () => {
    setFormOpen(false)
    handleCancelEdit()
  }

  const handleSubmitAndClose = async () => {
    await handleSubmit()
    setFormOpen(false)
  }

  const handleUpdateAndClose = async () => {
    await handleUpdate()
    setFormOpen(false)
  }

  // Client-side search filter theo biển số / tên chủ xe / mã phiếu
  const filteredList = pagedPhieu.filter((p) => {
    const q = search.toLowerCase()
    return (
      !q ||
      p.xe?.bienso?.toLowerCase().includes(q) ||
      p.xe?.tenchuxe?.toLowerCase().includes(q) ||
      String(p.maphieusc).includes(q)
    )
  })

  const tongDoanhThu = phieuList.reduce((s: number, p: any) => s + (p.tongtien ?? 0), 0)

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">

          {/* ── Page Header ── */}
          <div className="flex items-center justify-between gap-6 border-b border-slate-200 px-5 py-4">
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center justify-center w-8 h-8 rounded-md bg-slate-900 text-white">
                <ClipboardList size={16} />
              </div>
              <div>
                <h1 className="text-sm font-semibold text-slate-900 leading-none">
                  Phiếu Sửa Chữa
                </h1>
                <p className="text-xs text-slate-400 mt-0.5 leading-none">
                  Quản lý vật tư, tiền công, lịch sử bảo trì
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm biển số, chủ xe..."
                  className="h-8 w-52 rounded border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-400 focus:bg-white transition-colors"
                />
              </div>
              <button
                onClick={handleOpenAdd}
                className="flex items-center gap-1.5 h-8 rounded bg-slate-900 px-3 text-xs font-medium text-white hover:bg-slate-700 transition-colors"
              >
                <Plus size={13} />
                Lập phiếu
              </button>
            </div>
          </div>

          {/* ── Toolbar / Stats ── */}
          <div className="flex items-center gap-6 border-b border-slate-100 bg-white px-5 py-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-400">Tổng phiếu</span>
              <span className="text-xs font-semibold text-slate-700">{phieuList.length}</span>
            </div>
            <span className="text-slate-200 text-xs">|</span>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-400">Doanh thu</span>
              <span className="text-xs font-semibold text-slate-700 tabular-nums">
                {tongDoanhThu.toLocaleString("vi-VN")} đ
              </span>
            </div>
            {search && (
              <>
                <span className="text-slate-200 text-xs">|</span>
                <span className="text-xs text-slate-400">
                  Kết quả: <span className="font-semibold text-slate-600">{filteredList.length}</span>
                </span>
              </>
            )}
          </div>

          {/* ── Expandable Form ── */}
          <PhieuForm
            xe={xe}
            vatTu={vatTu}
            tienCong={tienCong}
            selectedXe={selectedXe}
            setSelectedXe={setSelectedXe}
            items={items}
            addItem={addItem}
            removeItem={removeItem}
            updateItem={updateItem}
            total={total}
            isEditing={isEditing}
            editingPhieu={editingPhieu}
            isOpen={formOpen}
            onSubmit={handleSubmitAndClose}
            onUpdate={handleUpdateAndClose}
            onCancel={handleClose}
          />

          {/* ── Table ── */}
          <PhieuTable
            phieuList={filteredList}
            selectedPhieu={selectedPhieu}
            chiTiet={chiTiet}
            onSelectPhieu={handleSelectPhieu}
            onEdit={handleOpenEdit}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />

        </div>
      </div>
    </div>
  )
}