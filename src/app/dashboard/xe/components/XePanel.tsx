import { X, Save, Trash2, ChevronDown, AlertTriangle } from "lucide-react"
import { useState } from "react"

interface Props {
  xe: any
  hieuXes: any[]
  onClose: () => void
  onChange: (xe: any) => void
  onSave: () => void
  onDelete: (bienso: string) => void
}

const inputCls =
  "w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-sm text-slate-800 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 transition-all"

const Label = ({ children }: { children: React.ReactNode }) => (
  <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
    {children}
  </label>
)

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <Label>{label}</Label>
    {children}
  </div>
)

export default function XePanel({ xe, hieuXes, onClose, onChange, onSave, onDelete }: Props) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const set = (field: string, value: any) => onChange({ ...xe, [field]: value })

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(xe.bienso)
    } else {
      setConfirmDelete(true)
      setTimeout(() => setConfirmDelete(false), 3000)
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/10 z-40 backdrop-blur-[1px]"
        onClick={onClose}
        style={{ animation: "fadeIn 120ms ease-out both" }}
      />

      {/* Panel */}
      <div
        className="fixed inset-y-0 right-0 w-[340px] bg-white border-l border-slate-200 z-50 flex flex-col"
        style={{ animation: "slideIn 160ms cubic-bezier(0.2, 0, 0, 1) both" }}
      >
        <style>{`
          @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
          @keyframes slideIn { from { transform: translateX(100%) } to { transform: translateX(0) } }
        `}</style>

        {/* Header */}
        <div className="flex items-start justify-between px-5 pt-5 pb-4 border-b border-slate-100">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Phương tiện</p>
            <code className="text-lg font-bold text-slate-900 tracking-wider leading-none">
              {xe.bienso}
            </code>
          </div>
          <button
            onClick={onClose}
            className="mt-0.5 p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <Field label="Chủ sở hữu">
            <input
              className={inputCls}
              value={xe.tenchuxe || ""}
              onChange={(e) => set("tenchuxe", e.target.value)}
            />
          </Field>

          <Field label="Hiệu xe">
            <div className="relative">
              <select
                value={xe.mahieuxe || ""}
                onChange={(e) => set("mahieuxe", e.target.value)}
                className={`${inputCls} appearance-none pr-7 cursor-pointer`}
              >
                <option value="">— Chọn —</option>
                {hieuXes.map((hx) => (
                  <option key={hx.mahieuxe} value={hx.mahieuxe}>{hx.tenhieuxe}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            </div>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Điện thoại">
              <input
                className={inputCls}
                value={xe.dienthoai || ""}
                onChange={(e) => set("dienthoai", e.target.value)}
              />
            </Field>
            <Field label="Tiền nợ">
              <div className="relative">
                <input
                  type="number"
                  className={`${inputCls} text-red-600 font-semibold pr-8`}
                  value={xe.tienno || 0}
                  onChange={(e) => set("tienno", Number(e.target.value))}
                />
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-red-300 font-medium">₫</span>
              </div>
            </Field>
          </div>

          <Field label="Địa chỉ">
            <textarea
              rows={2}
              className={`${inputCls} resize-none`}
              value={xe.diachi || ""}
              onChange={(e) => set("diachi", e.target.value)}
            />
          </Field>

          <Field label="Ngày tiếp nhận">
            <input
              type="date"
              className={inputCls}
              value={xe.ngaytiepnhan?.split("T")[0] || ""}
              onChange={(e) => set("ngaytiepnhan", e.target.value)}
            />
          </Field>

          {/* Danger zone */}
          <div className="pt-4 mt-4 border-t border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Vùng nguy hiểm</p>
            <button
              onClick={handleDelete}
              className={`w-full flex items-center justify-center gap-2 py-2 rounded text-sm font-medium transition-all
                ${confirmDelete
                  ? "bg-red-600 text-white border border-red-600 animate-pulse"
                  : "border border-red-200 text-red-500 hover:bg-red-50 hover:border-red-300"}`}
            >
              {confirmDelete ? (
                <><AlertTriangle className="w-3.5 h-3.5" /> Nhấn lần nữa để xác nhận xóa</>
              ) : (
                <><Trash2 className="w-3.5 h-3.5" /> Xóa xe {xe.bienso}</>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-100 bg-slate-50">
          <button
            onClick={onSave}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white text-sm font-semibold py-2.5 rounded hover:bg-slate-700 transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            Lưu thay đổi
          </button>
        </div>
      </div>
    </>
  )
}