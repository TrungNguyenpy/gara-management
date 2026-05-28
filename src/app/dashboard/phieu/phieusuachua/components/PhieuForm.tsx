"use client"

import { Plus, Trash2, X, AlertTriangle } from "lucide-react"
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
  isOpen: boolean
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
  isOpen,
  onSubmit, onUpdate, onCancel,
}: Props) {
  if (!isOpen) return null

  const vatTuOptions = vatTu.map((v) => ({ value: v.mavattu, label: v.tenvattu }))
  const tienCongOptions = tienCong.map((t) => ({
    value: t.matiencong,
    label: `${t.tennoidung} - ${t.chiphi.toLocaleString('vi-VN')} đ`
  }))

  return (
    <div className="border-b border-slate-200 bg-white animate-in slide-in-from-top-2 duration-150">
      {/* Form header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-slate-50">
        <h3 className="text-sm font-semibold text-slate-800">
          {isEditing
            ? `Chỉnh sửa phiếu #${String(editingPhieu?.maphieusc).padStart(4, "0")}`
            : "Lập phiếu sửa chữa mới"}
        </h3>
        <button
          onClick={onCancel}
          className="p-1 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Form body */}
      <div className="px-5 py-4 space-y-4 max-h-[60vh] overflow-y-auto">
        {/* Chọn xe */}
        <div className="space-y-1">
          <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Phương tiện <span className="text-rose-400">*</span>
          </label>
          <select
            value={selectedXe}
            onChange={(e) => setSelectedXe(e.target.value)}
            className="h-8 w-full rounded border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-slate-400 transition-colors appearance-none"
          >
            <option value="">-- Chọn xe trong gara --</option>
            {xe.map((x) => (
              <option key={x.bienso} value={x.bienso}>
                {x.bienso} — {x.tenchuxe}
              </option>
            ))}
          </select>
        </div>

        {/* Nội dung sửa chữa */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Nội dung sửa chữa
            </label>
            <button
              onClick={addItem}
              className="flex items-center gap-1 h-6 px-2.5 rounded border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Plus size={11} />
              Thêm dòng
            </button>
          </div>

          {/* Empty state */}
          {items.length === 0 && (
            <div className="flex flex-col items-center justify-center py-8 border border-dashed border-slate-200 rounded text-slate-400">
              <AlertTriangle size={18} className="mb-2 text-slate-300" />
              <p className="text-xs">Chưa có nội dung sửa chữa</p>
            </div>
          )}

          {/* Item rows */}
          <div className="space-y-2">
            {items.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[1fr_80px_1fr_auto] gap-2 items-end p-3 border border-slate-200 rounded bg-slate-50"
              >
                {/* Vật tư */}
                <div className="space-y-1">
                  {index === 0 && (
                    <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">
                      Vật tư / Phụ tùng
                    </label>
                  )}
                  <Combobox
                    options={vatTuOptions}
                    value={item.mavattu}
                    onChange={(val) => updateItem(index, "mavattu", Number(val))}
                    placeholder="Chọn vật tư..."
                  />
                </div>

                {/* Số lượng */}
                <div className="space-y-1">
                  {index === 0 && (
                    <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">
                      SL
                    </label>
                  )}
                  <input
                    type="number"
                    min={1}
                    value={item.soluong}
                    onChange={(e) => updateItem(index, "soluong", Math.max(1, Number(e.target.value)))}
                    className="h-8 w-full rounded border border-slate-200 bg-white px-2 text-xs text-center font-semibold text-slate-800 outline-none focus:border-slate-400 transition-colors"
                  />
                </div>

                {/* Tiền công */}
                <div className="space-y-1">
                  {index === 0 && (
                    <label className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">
                      Tiền công
                    </label>
                  )}
                  <Combobox
                    options={tienCongOptions}
                    value={item.matiencong}
                    onChange={(val) => updateItem(index, "matiencong", Number(val))}
                    placeholder="Chọn dịch vụ..."
                  />
                </div>

                {/* Xóa */}
                <div className={index === 0 ? "mt-5" : ""}>
                  <button
                    onClick={() => removeItem(index)}
                    className="h-8 w-8 flex items-center justify-center rounded border border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form footer */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 bg-slate-50">
        {/* Tổng tiền */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400 uppercase tracking-wide font-semibold">
            Thành tiền:
          </span>
          <span className="text-sm font-bold text-slate-800 tabular-nums">
            {total.toLocaleString("vi-VN")}
            <span className="ml-1 text-xs font-normal text-slate-400">đ</span>
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onCancel}
            className="h-8 px-4 rounded border border-slate-200 text-xs font-medium text-slate-500 hover:bg-slate-100 transition-colors"
          >
            Hủy
          </button>
          {isEditing ? (
            <button
              onClick={onUpdate}
              className="h-8 px-4 rounded bg-amber-500 text-xs font-semibold text-white hover:bg-amber-600 transition-colors"
            >
              Lưu cập nhật
            </button>
          ) : (
            <button
              onClick={onSubmit}
              className="h-8 px-4 rounded bg-slate-900 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
            >
              Lưu phiếu
            </button>
          )}
        </div>
      </div>
    </div>
  )
}