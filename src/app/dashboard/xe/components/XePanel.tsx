import { X, Car, User, Save, Trash2, ChevronDown } from "lucide-react"

interface Props {
  xe: any
  hieuXes: any[]
  onClose: () => void
  onChange: (xe: any) => void
  onSave: () => void
  onDelete: (bienso: string) => void
}

export default function XePanel({ xe, hieuXes, onClose, onChange, onSave, onDelete }: Props) {
  const set = (field: string, value: any) => onChange({ ...xe, [field]: value })

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-slate-100 shrink-0">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Chi tiết xe</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-5">
          {/* Banner biển số */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 text-white relative overflow-hidden">
            <Car className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5 rotate-12" />
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Phương tiện</p>
            <h3 className="text-3xl font-black tracking-widest font-mono">{xe.bienso}</h3>
          </div>

          {/* Chủ sở hữu */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Chủ sở hữu</label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700 outline-none"
                value={xe.tenchuxe || ""}
                onChange={(e) => set("tenchuxe", e.target.value)}
              />
            </div>
          </div>

          {/* Hiệu xe */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Hiệu xe</label>
            <div className="relative">
              <select
                value={xe.mahieuxe || ""}
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700 appearance-none outline-none"
                onChange={(e) => set("mahieuxe", e.target.value)}
              >
                <option value="">-- Chọn hiệu xe --</option>
                {hieuXes.map((hx) => (
                  <option key={hx.mahieuxe} value={hx.mahieuxe}>
                    {hx.tenhieuxe}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>

          {/* SĐT + Tiền nợ */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">SĐT</label>
              <input
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700 outline-none"
                value={xe.dienthoai || ""}
                onChange={(e) => set("dienthoai", e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tiền nợ</label>
              <input
                type="number"
                className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-bold text-rose-600 outline-none"
                value={xe.tienno || 0}
                onChange={(e) => set("tienno", Number(e.target.value))}
              />
            </div>
          </div>

          {/* Địa chỉ */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Địa chỉ</label>
            <textarea
              rows={2}
              className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700 outline-none resize-none"
              value={xe.diachi || ""}
              onChange={(e) => set("diachi", e.target.value)}
            />
          </div>

          {/* Ngày tiếp nhận */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Ngày tiếp nhận</label>
            <input
              type="date"
              className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700 outline-none"
              value={xe.ngaytiepnhan?.split("T")[0] || ""}
              onChange={(e) => set("ngaytiepnhan", e.target.value)}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 px-8 py-6 border-t border-slate-100 flex gap-3">
          <button
            onClick={onSave}
            className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-wider shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" /> Lưu thay đổi
          </button>
          <button
            onClick={() => onDelete(xe.bienso)}
            className="p-4 bg-rose-50 text-rose-500 rounded-2xl hover:bg-rose-100 transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </>
  )
}