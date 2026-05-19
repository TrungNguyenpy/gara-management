import { safeNumber } from "@/lib/format"

interface Props {
  data: { thang: string; doanhthu: number }[]
}

export default function RevenueChart({ data }: Props) {
  const safeData = (data || []).map(d => ({
    thang: d.thang,
    doanhthu: safeNumber(d.doanhthu),
  }))

  const max = Math.max(...safeData.map(d => d.doanhthu), 1)
  const tongNam = safeData.reduce((s, d) => s + d.doanhthu, 0)
  const currentMonthIdx = safeData.length - 1

  const fmt = (n: number) =>
    n >= 1_000_000
      ? `${(n / 1_000_000).toFixed(1)}M`
      : n >= 1_000
      ? `${(n / 1_000).toFixed(0)}K`
      : n.toString()

  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-slate-900">Doanh thu theo tháng</span>
          <span className="ml-2 text-[11px] text-slate-400">{new Date().getFullYear()}</span>
        </div>
        <div className="text-right">
          <span className="text-[11px] text-slate-400">Tổng năm&nbsp;</span>
          <span className="text-xs font-bold text-slate-700 tabular-nums">{fmt(tongNam)} VND</span>
        </div>
      </div>

      {/* Chart */}
      <div className="px-5 pt-4 pb-5">
        {safeData.length === 0 ? (
          <div className="h-28 flex items-center justify-center text-xs text-slate-400 italic">
            Chưa có dữ liệu
          </div>
        ) : (
          <>
            {/* Y-axis labels + bars */}
            <div className="flex gap-2 items-end h-28">
              {safeData.map((d, i) => {
                const heightPct = max > 0 ? (d.doanhthu / max) * 100 : 0
                const isCurrent = i === currentMonthIdx
                const isEmpty = d.doanhthu === 0

                return (
                  <div key={`${d.thang}-${i}`} className="flex-1 flex flex-col items-center gap-1 group relative">
                    {/* Hover tooltip */}
                    {!isEmpty && (
                      <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                        <div className="bg-slate-800 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap">
                          {fmt(d.doanhthu)}
                        </div>
                      </div>
                    )}

                    {/* Bar container */}
                    <div className="w-full flex items-end" style={{ height: "88px" }}>
                      <div
                        className={`w-full rounded-sm transition-all duration-300 ${
                          isCurrent
                            ? "bg-slate-800"
                            : isEmpty
                            ? "bg-slate-100"
                            : "bg-slate-300 group-hover:bg-slate-400"
                        }`}
                        style={{
                          height: isEmpty
                            ? "3px"
                            : `${Math.max(heightPct, 6)}%`,
                        }}
                      />
                    </div>

                    {/* Month label */}
                    <span className={`text-[9px] font-semibold tabular-nums ${
                      isCurrent ? "text-slate-800" : "text-slate-400"
                    }`}>
                      {d.thang}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm bg-slate-800" />
                <span className="text-[11px] text-slate-500">Tháng hiện tại</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm bg-slate-300" />
                <span className="text-[11px] text-slate-500">Các tháng trước</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}