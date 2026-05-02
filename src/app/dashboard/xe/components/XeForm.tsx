import { Plus, ChevronDown } from "lucide-react"

interface Props {
  form: any
  hieuXes: any[]
  onChange: (form: any) => void
  onSubmit: () => void
}

export default function XeForm({ form, hieuXes, onChange, onSubmit }: Props) {
  const set = (field: string, value: any) => onChange({ ...form, [field]: value })

  return (
    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 sticky top-24">
      <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
        <Plus className="text-blue-600 w-5 h-5" />
        Thêm xe mới
      </h3>

      <div className="space-y-4">
        {/* Biển số */}
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
            Biển số <span className="text-rose-400">*</span>
          </label>
          <input
            value={form.bienso}
            placeholder="29A-123.45"
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700 outline-none"
            onChange={(e) => set("bienso", e.target.value.toUpperCase())}
          />
        </div>

        {/* Tên chủ xe */}
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
            Tên chủ xe <span className="text-rose-400">*</span>
          </label>
          <input
            value={form.tenchuxe}
            placeholder="Nguyễn Văn A"
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700 outline-none"
            onChange={(e) => set("tenchuxe", e.target.value)}
          />
        </div>

        {/* Hiệu xe */}
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Hiệu xe</label>
          <div className="relative">
            <select
              value={form.mahieuxe}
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

        {/* Số điện thoại */}
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Số điện thoại</label>
          <input
            value={form.dienthoai}
            placeholder="090..."
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700 outline-none"
            onChange={(e) => set("dienthoai", e.target.value)}
          />
        </div>

        <button
          onClick={onSubmit}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-wider shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all mt-2 flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" /> Xác nhận thêm
        </button>
      </div>
    </div>
  )
}