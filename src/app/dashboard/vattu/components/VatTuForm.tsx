import { X, AlertTriangle } from "lucide-react"
import { VatTu } from "@/types/vattu"

interface Props {
  form: VatTu
  editingId: number | null
  isOpen: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onSubmit: () => void
  onClose: () => void
}

export default function VatTuForm({
  form,
  editingId,
  isOpen,
  onChange,
  onSubmit,
  onClose,
}: Props) {
  if (!isOpen) return null

  const isEditing = editingId !== null
  const isLowStock = form.soluongton < 5 && form.soluongton > 0

  return (
    <div className="border-b border-slate-200 bg-slate-50 animate-in slide-in-from-top-2 duration-150">
      {/* Form header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-800">
          {isEditing ? "Cập nhật vật tư" : "Thêm vật tư mới"}
        </h3>
        <button
          onClick={onClose}
          className="p-1 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Form body */}
      <div className="px-6 py-4">
        <div className="flex items-end gap-4 flex-wrap">
          {/* Tên vật tư */}
          <div className="flex-1 min-w-48 space-y-1">
            <label className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
              Tên phụ tùng <span className="text-rose-400">*</span>
            </label>
            <input
              name="tenvattu"
              value={form.tenvattu}
              onChange={onChange}
              placeholder="VD: Nhớt Castrol 10W40..."
              className="h-8 w-full rounded border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none placeholder:text-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-colors"
            />
          </div>

          {/* Đơn giá */}
          <div className="w-36 space-y-1">
            <label className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
              Đơn giá (đ)
            </label>
            <input
              name="dongia"
              type="number"
              value={form.dongia}
              onChange={onChange}
              className="h-8 w-full rounded border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-colors"
            />
          </div>

          {/* Tồn kho */}
          <div className="w-28 space-y-1">
            <label className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
              Tồn kho
            </label>
            <input
              name="soluongton"
              type="number"
              value={form.soluongton}
              onChange={onChange}
              className="h-8 w-full rounded border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-colors"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 pb-0">
            <button
              onClick={onSubmit}
              className="h-8 rounded bg-slate-900 px-4 text-xs font-medium text-white hover:bg-slate-700 transition-colors"
            >
              {isEditing ? "Lưu cập nhật" : "Thêm vào kho"}
            </button>
            <button
              onClick={onClose}
              className="h-8 rounded border border-slate-200 bg-white px-4 text-xs font-medium text-slate-500 hover:bg-slate-50 transition-colors"
            >
              Hủy
            </button>
          </div>
        </div>

        {/* Low stock warning */}
        {isLowStock && (
          <div className="mt-3 flex items-center gap-2 rounded border border-amber-200 bg-amber-50 px-3 py-2">
            <AlertTriangle size={13} className="text-amber-500 shrink-0" />
            <span className="text-xs text-amber-700 font-medium">
              Tồn kho đang ở mức thấp — dưới 5 đơn vị
            </span>
          </div>
        )}
      </div>
    </div>
  )
}