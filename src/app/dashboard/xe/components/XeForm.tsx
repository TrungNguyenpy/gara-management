import { ChevronDown, Loader2, X } from "lucide-react"

interface FormFields {
  bienso: string
  tenchuxe: string
  mahieuxe: string
  dienthoai: string
}

interface ModalProps {
  open: boolean
  form: FormFields
  hieuXes: any[]
  loading: boolean
  onChange: (form: any) => void
  onSubmit: () => void
  onClose: () => void
}

/* ── Shared primitives ── */
const inputCls =
  "w-full h-9 px-3 text-sm text-slate-800 bg-white border border-slate-200 rounded-md " +
  "focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 " +
  "placeholder:text-slate-300 transition-all"

const Label = ({ children, required }: { children: React.ReactNode; required?: boolean }) => (
  <label className="block text-xs font-semibold text-slate-500 mb-1.5">
    {children}
    {required && <span className="text-red-400 ml-0.5 font-normal"> *</span>}
  </label>
)

/* ── Modal component — render ở root trong page.tsx ── */
export function XeFormModal({
  open, form, hieuXes, loading, onChange, onSubmit, onClose,
}: ModalProps) {
  if (!open) return null

  const set = (field: string, value: any) => onChange({ ...form, [field]: value })
  const canSubmit = !!form.bienso.trim() && !!form.tenchuxe.trim()

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ animation: "backdropIn 120ms ease-out both" }}
    >
      <style>{`
        @keyframes backdropIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes modalIn     { from { opacity: 0; transform: scale(0.97) translateY(6px) }
                                 to   { opacity: 1; transform: scale(1)    translateY(0)   } }
      `}</style>

      {/* Dimmed overlay */}
      <div
        className="absolute inset-0 bg-black/30"
        onClick={() => !loading && onClose()}
      />

      {/* Dialog */}
      <div
        className="relative w-full max-w-md bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden"
        style={{ animation: "modalIn 160ms cubic-bezier(0.2,0,0,1) both" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">Thêm xe mới</h2>
            <p className="text-xs text-slate-400 mt-0.5">Điền thông tin phương tiện cần thêm</p>
          </div>
          <button
            onClick={() => !loading && onClose()}
            disabled={loading}
            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-30"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Row 1: Biển số + Hiệu xe */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label required>Biển số</Label>
              <input
                autoFocus
                className={`${inputCls} font-mono font-semibold tracking-widest`}
                value={form.bienso}
                placeholder="29A-123.45"
                onChange={(e) => set("bienso", e.target.value.toUpperCase())}
              />
            </div>
            <div>
              <Label>Hiệu xe</Label>
              <div className="relative">
                <select
                  value={form.mahieuxe}
                  onChange={(e) => set("mahieuxe", e.target.value)}
                  className={`${inputCls} appearance-none pr-8 cursor-pointer`}
                >
                  <option value="">— Chọn —</option>
                  {hieuXes.map((hx) => (
                    <option key={hx.mahieuxe} value={hx.mahieuxe}>{hx.tenhieuxe}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Row 2: Chủ xe + SĐT */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label required>Chủ xe</Label>
              <input
                className={inputCls}
                value={form.tenchuxe}
                placeholder="Nguyễn Văn A"
                onChange={(e) => set("tenchuxe", e.target.value)}
              />
            </div>
            <div>
              <Label>Số điện thoại</Label>
              <input
                className={inputCls}
                value={form.dienthoai}
                placeholder="090..."
                type="tel"
                onChange={(e) => set("dienthoai", e.target.value)}
              />
            </div>
          </div>

          {/* Required note */}
          <p className="text-[11px] text-slate-400">
            <span className="text-red-400">*</span> Bắt buộc nhập
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/60">
          <button
            onClick={onClose}
            disabled={loading}
            className="h-8 px-4 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50 hover:border-slate-300 transition-colors disabled:opacity-40"
          >
            Hủy
          </button>
          <button
            onClick={onSubmit}
            disabled={loading || !canSubmit}
            className="inline-flex items-center gap-1.5 h-8 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Đang lưu...</>
              : "Xác nhận"}
          </button>
        </div>
      </div>
    </div>
  )
}