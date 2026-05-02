import { Car, DollarSign, ClipboardList, TrendingUp, TrendingDown } from "lucide-react"

interface Props {
  totalXe: number
  doanhThuHomNay: number
  doanhThuChange: string
  soPhieuHomNay: number
  phieuChange: number
}

export default function StatsGrid({
  totalXe,
  doanhThuHomNay, doanhThuChange,
  soPhieuHomNay, phieuChange,
}: Props) {
  const stats = [
    {
      title: "Tổng số xe",
      value: totalXe.toLocaleString(),
      icon: <Car className="w-6 h-6 text-emerald-600" />,
      badge: "Trong hệ thống",
      badgeStyle: "bg-slate-100 text-slate-500",
      color: "bg-emerald-50",
      trend: null,
    },
    {
      title: "Doanh thu hôm nay",
      value: `${(doanhThuHomNay / 1000).toFixed(0)}k`,
      icon: <DollarSign className="w-6 h-6 text-blue-600" />,
      badge: doanhThuChange,
      badgeStyle: doanhThuChange.startsWith("+")
        ? "bg-emerald-100 text-emerald-600"
        : "bg-rose-100 text-rose-600",
      color: "bg-blue-50",
      trend: doanhThuChange.startsWith("+") ? "up" : "down",
    },
    {
      title: "Phiếu sửa hôm nay",
      value: soPhieuHomNay.toString(),
      icon: <ClipboardList className="w-6 h-6 text-violet-600" />,
      badge: phieuChange === 0
        ? "Bằng hôm qua"
        : phieuChange > 0
          ? `+${phieuChange} so hôm qua`
          : `${phieuChange} so hôm qua`,
      badgeStyle: phieuChange >= 0
        ? "bg-emerald-100 text-emerald-600"
        : "bg-rose-100 text-rose-600",
      color: "bg-violet-50",
      trend: phieuChange >= 0 ? "up" : "down",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="group bg-white p-6 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_20px_50px_rgba(8,112,184,0.07)] transition-all duration-500 relative overflow-hidden"
        >
          <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full ${stat.color} opacity-20 group-hover:scale-150 transition-transform duration-700`} />

          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className={`${stat.color} p-4 rounded-2xl`}>{stat.icon}</div>
            {stat.trend === "up"
              ? <TrendingUp className="w-4 h-4 text-emerald-400" />
              : stat.trend === "down"
                ? <TrendingDown className="w-4 h-4 text-rose-400" />
                : null}
          </div>

          <div className="relative z-10">
            <p className="text-slate-500 font-bold text-sm mb-1 uppercase tracking-wider">
              {stat.title}
            </p>
            <div className="flex items-baseline gap-3">
              <h3 className="text-4xl font-black text-slate-900">{stat.value}</h3>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stat.badgeStyle}`}>
                {stat.badge}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}