import { Package, Search, Plus } from "lucide-react"

interface Props {
  search: string
  onSearchChange: (value: string) => void
  onAdd: () => void
}

export default function VatTuHeader({ search, onSearchChange, onAdd }: Props) {
  return (
    <div className="flex items-center justify-between gap-6 border-b border-slate-200 bg-white px-6 py-4">
      {/* Left: title */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-slate-900 text-white">
          <Package size={16} />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-slate-900 leading-none">
            Vật Tư & Phụ Tùng
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 leading-none">
            Quản lý kho linh kiện
          </p>
        </div>
      </div>

      {/* Right: search + action */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={13}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm vật tư..."
            className="h-8 w-56 rounded-md border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-400 focus:bg-white transition-colors"
          />
        </div>

        <button
          onClick={onAdd}
          className="flex items-center gap-1.5 h-8 rounded-md bg-slate-900 px-3 text-xs font-medium text-white hover:bg-slate-700 transition-colors"
        >
          <Plus size={13} />
          Thêm vật tư
        </button>
      </div>
    </div>
  )
}