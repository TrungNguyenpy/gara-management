import { Car, DollarSign, ClipboardList, ArrowUp, ArrowDown, Minus } from "lucide-react"
import { safeNumber } from "@/lib/format"

interface Props {
  totalXe: number
  doanhThuHomNay: number
  doanhThuChange: string
  soPhieuHomNay: number
  phieuChange: number
}

function TrendBadge({ value }: { value: string | number }) {
  const str = String(value)
  const isUp = str.startsWith("+") || (typeof value === "number" && value > 0)
  const isDown = str.startsWith("-") || (typeof value === "number" && value < 0)
  const isNeutral = !isUp && !isDown

  return (
    <span className={`inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums ${
      isUp ? "text-emerald-600" : isDown ? "text-red-500" : "text-slate-400"
    }`}>
      {isUp ? <ArrowUp size={10} /> : isDown ? <ArrowDown size={10} /> : <Minus size={10} />}
      {str}
    </span>
  )
}

export default function StatsGrid({
  totalXe,
  doanhThuHomNay,
  doanhThuChange,
  soPhieuHomNay,
  phieuChange,
}: Props) {
  const doanhThuSafe = safeNumber(doanhThuHomNay)

  const stats = [
    {
      label: "Tổng xe trong hệ thống",
      value: safeNumber(totalXe).toLocaleString("vi-VN"),
      unit: "xe",
      icon: <Car size={14} className="text-slate-400" />,
      trend: null,
      sub: "Tất cả phương tiện",
    },
    {
      label: "Doanh thu hôm nay",
      value: doanhThuSafe >= 1_000_000
        ? `${(doanhThuSafe / 1_000_000).toFixed(1)}M`
        : doanhThuSafe >= 1_000
        ? `${(doanhThuSafe / 1_000).toFixed(0)}K`
        : doanhThuSafe.toLocaleString("vi-VN"),
      unit: "VND",
      icon: <DollarSign size={14} className="text-slate-400" />,
      trend: <TrendBadge value={doanhThuChange} />,
      sub: "So với hôm qua",
    },
    {
      label: "Phiếu sửa hôm nay",
      value: safeNumber(soPhieuHomNay).toString(),
      unit: "phiếu",
      icon: <ClipboardList size={14} className="text-slate-400" />,
      trend: <TrendBadge value={phieuChange >= 0 ? `+${phieuChange}` : String(phieuChange)} />,
      sub: "So với hôm qua",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-lg overflow-hidden mb-5">
      {stats.map((s, i) => (
        <div key={i} className="bg-white px-5 py-4 flex flex-col gap-3">
          {/* Label row */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{s.label}</span>
            {s.icon}
          </div>

          {/* Value */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-slate-900 tabular-nums leading-none">{s.value}</span>
            <span className="text-xs text-slate-400 font-medium">{s.unit}</span>
          </div>

          {/* Sub / trend */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-400">{s.sub}</span>
            {s.trend}
          </div>
        </div>
      ))}
    </div>
  )
}