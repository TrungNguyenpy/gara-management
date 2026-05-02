"use client"

import {
  FileText, Calendar, Settings2,
  ChevronRight, ChevronLeft, Hash, Package
} from "lucide-react"

const HEADERS_PHIEU = ["Mã phiếu", "Thông tin xe", "Ngày lập", "Tổng tiền", ""]
const HEADERS_CHITIET = ["Vật tư/Phụ tùng", "Số lượng", "Tiền công", "Thành tiền"]

interface Props {
  phieuList: any[]
  selectedPhieu: any
  chiTiet: any[]
  onSelectPhieu: (phieu: any) => void
  onEdit: (phieu: any) => void
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function PhieuTable({
  phieuList,
  selectedPhieu,
  chiTiet,
  onSelectPhieu,
  onEdit,
  currentPage,   // 🔹 Fix #1: destructure đủ props (code gốc thiếu 3 props này)
  totalPages,
  onPageChange,
}: Props) {
  return (
    <div className="space-y-8">
      {/* --- BẢNG DANH SÁCH PHIẾU --- */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
            <FileText className="text-blue-600 w-5 h-5" />
            Lịch sử phiếu sửa chữa
          </h2>
          <span className="text-[10px] font-black bg-blue-50 text-blue-600 px-3 py-1 rounded-full uppercase tracking-widest">
            {phieuList.length} Phiếu
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                {HEADERS_PHIEU.map((col) => (
                  <th key={col} className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {phieuList.map((p) => {
                const isSelected = selectedPhieu?.maphieusc === p.maphieusc
                return (
                  <tr
                    key={p.maphieusc}
                    onClick={() => onSelectPhieu(p)}
                    className={`group cursor-pointer transition-all ${
                      isSelected ? "bg-blue-50/50" : "hover:bg-slate-50/80"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Hash className="w-3 h-3 text-slate-400" />
                        <span className="font-bold text-slate-700">{p.maphieusc}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="bg-slate-900 text-white font-mono text-[11px] px-2 py-0.5 rounded-md w-fit mb-1">
                          {p.xe?.bienso ?? "—"}
                        </span>
                        <span className="text-sm font-bold text-slate-600">{p.xe?.tenchuxe ?? "—"}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                        <Calendar className="w-4 h-4 text-slate-300" />
                        {p.ngaysuachua
                          ? new Date(p.ngaysuachua).toLocaleDateString("vi-VN")
                          : "—"}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-blue-600 font-black">
                      {(p.tongtien ?? 0).toLocaleString()}{" "}
                      <span className="text-[10px] ml-0.5">VND</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        className="opacity-0 group-hover:opacity-100 p-2 bg-amber-100 text-amber-600 rounded-xl hover:bg-amber-200 transition-all mr-2"
                        onClick={(e) => { e.stopPropagation(); onEdit(p) }}
                      >
                        <Settings2 className="w-4 h-4" />
                      </button>
                      <ChevronRight
                        className={`inline-block w-5 h-5 transition-transform ${
                          isSelected ? "text-blue-600 translate-x-1" : "text-slate-200"
                        }`}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* 🔹 Fix #2: Phân trang nằm TRONG thẻ div bọc bảng (border-t mới hiển thị đúng) */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs text-slate-400 font-medium">
              Trang{" "}
              <span className="font-black text-slate-600">{currentPage}</span>{" "}
              / {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                const isNearCurrent = Math.abs(page - currentPage) <= 1
                const isEdge = page === 1 || page === totalPages
                if (!isNearCurrent && !isEdge) {
                  if (page === 2 || page === totalPages - 1)
                    return <span key={page} className="text-slate-300 text-xs px-1">...</span>
                  return null
                }
                return (
                  <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`w-8 h-8 rounded-xl text-xs font-black transition-all
                      ${page === currentPage
                        ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                        : "text-slate-500 hover:bg-slate-100"
                      }`}
                  >
                    {page}
                  </button>
                )
              })}

              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                {/* 🔹 Fix #3: dùng ChevronRight thay vì import nhầm tên bị conflict */}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* --- CHI TIẾT PHIẾU ĐƯỢC CHỌN --- */}
      {selectedPhieu && (
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-blue-900/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-start mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Package className="text-blue-400 w-6 h-6" />
                <h3 className="text-2xl font-black tracking-tight">Chi tiết nội dung phiếu</h3>
              </div>
              <p className="text-slate-400 text-sm font-medium">
                Mã số phiếu:{" "}
                <span className="text-white font-mono">#{selectedPhieu.maphieusc}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Tổng chi phí</p>
              <p className="text-3xl font-black text-blue-400 italic">
                {(selectedPhieu.tongtien ?? 0).toLocaleString()}{" "}
                <span className="text-sm not-italic uppercase">vnd</span>
              </p>
            </div>
          </div>

          <div className="bg-white/5 rounded-3xl overflow-hidden border border-white/10">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10">
                  {HEADERS_CHITIET.map((col) => (
                    <th key={col} className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {chiTiet.map((ct) => (
                  <tr key={ct.mactpsc} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-200">
                      {ct.vattuphutung?.tenvattu ?? "—"}
                    </td>
                    <td className="px-6 py-4 text-slate-400 font-mono italic">
                      x{ct.soluong}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-slate-300">
                        {ct.tiencong?.tennoidung ?? "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-black text-blue-400">
                      {(ct.thanhtien ?? 0).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end gap-6 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 italic">
            <span>Dịch vụ chuyên nghiệp</span>
            <span className="text-blue-500">GaraPro System</span>
          </div>
        </div>
      )}
    </div>
  )
}