import { TrendingUp } from "lucide-react"

interface Props {
  data: { thang: string; doanhthu: number }[]
}

export default function RevenueChart({ data }: Props) {
  const max = Math.max(...data.map((d) => d.doanhthu), 1)
  const tongNam = data.reduce((s, d) => s + d.doanhthu, 0)

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden col-span-1 lg:col-span-2">
      <TrendingUp className="absolute right-[-20px] bottom-[-20px] w-64 h-64 text-white opacity-10 rotate-12" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h4 className="text-xl font-black mb-1">Doanh thu theo tháng</h4>
            <p className="text-blue-200 text-sm font-medium">
              Tổng năm nay:{" "}
              <span className="text-white font-black">
                {(tongNam / 1_000_000).toFixed(1)}M VND
              </span>
            </p>
          </div>
          <span className="text-[10px] font-black bg-white/10 px-3 py-1.5 rounded-full uppercase tracking-widest">
            {new Date().getFullYear()}
          </span>
        </div>

        {data.length === 0 ? (
          <p className="text-blue-200 text-sm italic text-center py-8">Chưa có dữ liệu</p>
        ) : (
          <div className="flex items-end gap-2 h-32">
            {data.map((d, i) => {
              const heightPct = max > 0 ? (d.doanhthu / max) * 100 : 0
              const isCurrentMonth = i === data.length - 1

              return (
                <div key={d.thang} className="flex-1 flex flex-col items-center gap-1.5 group">
                  {/* Tooltip doanh thu */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[9px] font-black bg-white text-blue-700 px-1.5 py-0.5 rounded-lg whitespace-nowrap">
                    {d.doanhthu > 0
                      ? `${(d.doanhthu / 1000).toFixed(0)}k`
                      : "0"}
                  </div>

                  {/* Bar */}
                  <div className="w-full flex items-end" style={{ height: "80px" }}>
                    <div
                      className={`w-full rounded-t-lg transition-all duration-500 ${
                        isCurrentMonth
                          ? "bg-white shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                          : "bg-white/30 group-hover:bg-white/50"
                      }`}
                      style={{
                        height: `${Math.max(heightPct, d.doanhthu > 0 ? 4 : 1)}%`,
                        minHeight: "4px",
                      }}
                    />
                  </div>

                  {/* Label tháng */}
                  <span className={`text-[9px] font-black ${isCurrentMonth ? "text-white" : "text-blue-300"}`}>
                    {d.thang}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}