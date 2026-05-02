"use client"

import { Plus, Trash2, Save, X, Car, Wrench, Calculator, AlertCircle } from "lucide-react"
import Combobox from "./Combobox"

interface Props {
  xe: any[]
  vatTu: any[]
  tienCong: any[]
  selectedXe: string
  setSelectedXe: (val: string) => void
  items: any[]
  addItem: () => void
  removeItem: (i: number) => void
  updateItem: (i: number, field: string, value: any) => void
  total: number
  isEditing: boolean
  editingPhieu: any
  onSubmit: () => void
  onUpdate: () => void
  onCancel: () => void
}

export default function PhieuForm({
  xe, vatTu, tienCong,
  selectedXe, setSelectedXe,
  items, addItem, removeItem, updateItem,
  total,
  isEditing, editingPhieu,
  onSubmit, onUpdate, onCancel,
}: Props) {
  const vatTuOptions = vatTu.map((v) => ({ value: v.mavattu, label: v.tenvattu }))
  const tienCongOptions = tienCong.map((t) => ({ value: t.matiencong, label: t.tennoidung }))

  return (
    // Backdrop
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Panel */}
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">

        {/* ── Header ── */}
        <div className={`px-8 py-6 flex items-center justify-between shrink-0 border-b border-slate-100 ${isEditing ? "bg-amber-50" : "bg-blue-50"}`}>
          <div className="flex items-center gap-3">
            {isEditing
              ? <Wrench className="w-6 h-6 text-amber-500" />
              : <Plus className="w-6 h-6 text-blue-600" />}
            <div>
              <h2 className="text-xl font-black text-slate-800">
                {isEditing ? `Chỉnh sửa phiếu #${editingPhieu.maphieusc}` : "Lập phiếu sửa chữa mới"}
              </h2>
              <p className="text-sm text-slate-400 font-medium mt-0.5">
                {isEditing ? "Cập nhật thông tin phiếu bên dưới" : "Điền đầy đủ thông tin để tạo phiếu"}
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-2 rounded-xl hover:bg-black/5 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ── Body (scrollable) ── */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">

          {/* Chọn xe */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-black text-slate-600 uppercase tracking-wide">
              <Car className="w-4 h-4" /> Phương tiện
            </label>
            <select
              value={selectedXe}
              onChange={(e) => setSelectedXe(e.target.value)}
              className="w-full px-4 py-3.5 text-base font-semibold text-slate-700 bg-slate-50 rounded-2xl border-2 border-transparent hover:border-blue-100 focus:border-blue-400 focus:bg-white outline-none transition-all appearance-none"
            >
              <option value="">-- Chọn xe trong gara --</option>
              {xe.map((x) => (
                <option key={x.bienso} value={x.bienso}>
                  {x.bienso} — {x.tenchuxe}
                </option>
              ))}
            </select>
          </div>

          {/* Danh sách item */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-black text-slate-600 uppercase tracking-wide">
                Nội dung sửa chữa
              </label>
              <button
                onClick={addItem}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-200"
              >
                <Plus className="w-4 h-4" /> Thêm dòng
              </button>
            </div>

            {/* Empty state */}
            {items.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed border-slate-200 rounded-2xl">
                <AlertCircle className="w-10 h-10 text-slate-200 mb-3" />
                <p className="text-slate-400 text-sm font-semibold">Chưa có nội dung sửa chữa</p>
                <p className="text-slate-300 text-xs mt-1">Nhấn "+ Thêm dòng" để bắt đầu</p>
              </div>
            )}

            {/* Các dòng chi tiết */}
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={index} className="bg-slate-50 rounded-2xl p-5 border-2 border-transparent hover:border-blue-100 transition-all">

                  {/* Label dòng + nút xóa */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                      Dòng {index + 1}
                    </span>
                    <button
                      onClick={() => removeItem(index)}
                      className="flex items-center gap-1.5 text-xs font-bold text-rose-400 hover:text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Xóa
                    </button>
                  </div>

                  {/* Vật tư */}
                  <div className="space-y-1.5 mb-4">
                    <label className="text-sm font-bold text-slate-500">Vật tư / Phụ tùng</label>
                    <Combobox
                      options={vatTuOptions}
                      value={item.mavattu}
                      onChange={(val) => updateItem(index, "mavattu", Number(val))}
                      placeholder="Tìm và chọn vật tư..."
                    />
                  </div>

                  {/* Số lượng + Tiền công - cùng hàng */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-slate-500">Số lượng</label>
                      <input
                        type="number"
                        min={1}
                        value={item.soluong}
                        onChange={(e) =>
                          updateItem(index, "soluong", Math.max(1, Number(e.target.value)))
                        }
                        className="w-full px-4 py-3.5 text-base font-black text-center text-blue-600 bg-white rounded-2xl border-2 border-transparent focus:border-blue-400 outline-none transition-all"
                      />
                    </div>
                    <div className="col-span-2 space-y-1.5">
                      <label className="text-sm font-bold text-slate-500">Tiền công</label>
                      <Combobox
                        options={tienCongOptions}
                        value={item.matiencong}
                        onChange={(val) => updateItem(index, "matiencong", Number(val))}
                        placeholder="Tìm nội dung tiền công..."
                      />
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Footer cố định ── */}
        <div className="shrink-0 px-8 py-5 border-t border-slate-100 bg-white flex items-center justify-between gap-4">
          {/* Tổng tiền */}
          <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-0.5">
              <Calculator className="w-3.5 h-3.5" /> Thành tiền dự tính
            </p>
            <p className="text-2xl font-black text-blue-600">
              {total.toLocaleString("vi-VN")}
              <span className="text-sm font-bold ml-1.5 text-blue-400">VND</span>
            </p>
          </div>

          {/* Nút action */}
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="px-5 py-3 text-sm font-bold text-slate-500 bg-slate-100 rounded-2xl hover:bg-slate-200 transition-all"
            >
              Hủy
            </button>
            {isEditing ? (
              <button
                onClick={onUpdate}
                className="flex items-center gap-2 px-6 py-3 text-sm font-black text-white bg-amber-500 rounded-2xl hover:bg-amber-600 active:scale-95 transition-all shadow-lg shadow-amber-200"
              >
                <Save className="w-4 h-4" /> Cập nhật phiếu
              </button>
            ) : (
              <button
                onClick={onSubmit}
                className="flex items-center gap-2 px-6 py-3 text-sm font-black text-white bg-slate-900 rounded-2xl hover:bg-black active:scale-95 transition-all shadow-lg shadow-slate-300"
              >
                <Save className="w-4 h-4" /> Lưu phiếu
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}