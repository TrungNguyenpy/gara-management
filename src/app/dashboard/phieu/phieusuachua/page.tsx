"use client"

import { useState } from "react"
import { usePhieuData } from "./hooks/usePhieuData"
import { usePhieuForm } from "./hooks/usePhieuForm"
import PhieuTable from "./components/PhieuTable"
import PhieuForm from "./components/PhieuForm"
import { ClipboardList, Plus, X } from "lucide-react"

// 🔹 Fix #1: tên component phải viết hoa (PascalCase)
// "phieusuachua" → "PhieuSuaChua", Next.js yêu cầu page export default là function bình thường
// nhưng component dùng ở nơi khác bắt buộc PascalCase
export default function PhieuSuaChua() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const {
    xe, vatTu, tienCong,
    fetchPhieu,
    selectedPhieu, chiTiet, handleSelectPhieu,
    pagedPhieu, currentPage, totalPages, setCurrentPage,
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

  const openAddModal = () => {
    handleCancelEdit()
    setIsModalOpen(true)
  }

  const openEditModal = (phieu: any) => {
    handleEdit(phieu)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    handleCancelEdit()
  }

  // 🔹 Fix #2: handleSubmit/handleUpdate là async, đóng modal SAU KHI thành công
  // Không đóng modal ngay lập tức vì nếu có lỗi validate/API thì modal đóng mà không báo lỗi
  const handleSubmitAndClose = async () => {
    await handleSubmit()
    closeModal()
  }

  const handleUpdateAndClose = async () => {
    await handleUpdate()
    closeModal()
  }

  return (
    <div className="p-6 lg:p-10 bg-[#F8FAFC] min-h-screen font-sans relative">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <ClipboardList className="text-blue-600 w-8 h-8" />
            Phiếu Sửa Chữa
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            Quản lý chi tiết vật tư, tiền công và lịch sử bảo trì.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-200 transition-all active:scale-95 flex items-center gap-2 justify-center"
        >
          <Plus size={18} /> Lập phiếu mới
        </button>
      </div>

      {/* Danh sách phiếu */}
      {/* 🔹 Fix #3: truyền pagedPhieu thay vì phieuList để phân trang hoạt động */}
      <div className="w-full">
        <PhieuTable
          phieuList={pagedPhieu}
          selectedPhieu={selectedPhieu}
          chiTiet={chiTiet}
          onSelectPhieu={handleSelectPhieu}
          onEdit={openEditModal}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={closeModal}
          />
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-300">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-[60] p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
            >
              <X size={20} />
            </button>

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
              onSubmit={handleSubmitAndClose}
              onUpdate={handleUpdateAndClose}
              onCancel={closeModal}
            />
          </div>
        </div>
      )}
    </div>
  )
}