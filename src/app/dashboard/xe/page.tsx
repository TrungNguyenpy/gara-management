"use client"

import { Car } from "lucide-react"
import { useXeData } from "./hooks/useXeData"
import XeTable from "./components/XeTable"
import XeForm from "./components/XeForm"
import XePanel from "./components/XePanel"

export default function XePage() {
  const {
    loading, hieuXes,
    pagedData, currentPage, totalPages, setCurrentPage,
    form, setForm,
    selectedXe, setSelectedXe, isPanelOpen, setIsPanelOpen,
    openDetail, handleCreate, handleDelete, handleSaveUpdate,
  } = useXeData()

  return (
    <div className="p-6 lg:p-10 bg-[#F8FAFC] min-h-screen font-sans">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
          <Car className="text-blue-600 w-8 h-8" />
          Quản lý danh sách xe
        </h1>
        <p className="text-slate-500 font-medium mt-1">
          Theo dõi phương tiện và thông tin chủ xe trong hệ thống.
        </p>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Bảng danh sách */}
        <div className="lg:col-span-2">
          <XeTable
            data={pagedData}
            loading={loading}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            onSelectXe={openDetail}
          />
        </div>

        {/* Form thêm mới */}
        <div className="lg:col-span-1">
          <XeForm
            form={form}
            hieuXes={hieuXes}
            onChange={setForm}
            onSubmit={handleCreate}
          />
        </div>
      </div>

      {/* Side panel chi tiết / sửa */}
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