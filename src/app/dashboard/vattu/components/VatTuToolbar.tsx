import { VatTu } from "@/types/vattu"

interface Props {
  list: VatTu[]
  totalItems: number
  filterStatus: "all" | "low" | "ok"
  onFilterChange: (status: "all" | "low" | "ok") => void
}

export default function VatTuToolbar({
  list,
  totalItems,
  filterStatus,
  onFilterChange,
}: Props) {
  const lowStock = list.filter((i) => i.soluongton < 5).length

  const filters: { label: string; value: "all" | "low" | "ok" }[] = [
    { label: "Tất cả", value: "all" },
    { label: "Sắp hết", value: "low" },
    { label: "Còn hàng", value: "ok" },
  ]

  return (
    <div className="flex items-center justify-between px-6 py-3 border-b border-slate-100 bg-white">
      {/* Stats */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-slate-400">Tổng cộng</span>
          <span className="text-xs font-semibold text-slate-700">
            {totalItems} mặt hàng
          </span>
        </div>

        {lowStock > 0 && (
          <>
            <span className="text-slate-200">|</span>
            <div className="flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span className="text-xs text-rose-600 font-medium">
                {lowStock} sắp hết hàng
              </span>
            </div>
          </>
        )}
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-0.5">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
              filterStatus === f.value
                ? "bg-white text-slate-900 shadow-sm border border-slate-200"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}