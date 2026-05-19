import { safeNumber } from "@/lib/format"
import { ArrowUpRight, Phone } from "lucide-react"

interface Props {
  data: any[]
}

export default function DebtAlert({ data }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-900">Xe đang nợ tiền</span>
          {data.length > 0 && (
            <span className="text-[10px] font-semibold bg-red-50 text-red-500 border border-red-100 px-1.5 py-0.5 rounded">
              {data.length}
            </span>
          )}
        </div>
        <a
          href="/dashboard/xe"
          className="flex items-center gap-0.5 text-[11px] font-semibold text-slate-500 hover:text-slate-800 transition-colors"
        >
          Xem tất cả <ArrowUpRight size={11} />
        </a>
      </div>

      {/* Content */}
      {data.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-xs text-emerald-600 font-semibold">Không có xe nào đang nợ tiền</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-50">
          {data.map((xe, idx) => {
            const rowKey = xe.bienso ? `debt-${xe.bienso}` : `debt-idx-${idx}`
            const tienno = safeNumber(xe.tienno)

            return (
              <div
                key={rowKey}
                className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors gap-3"
              >
                {/* Left */}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-700 shrink-0">
                      {xe.bienso ?? "—"}
                    </span>
                    <span className="text-xs text-slate-500 truncate">{xe.tenchuxe ?? "—"}</span>
                  </div>
                  {xe.dienthoai && (
                    <div className="flex items-center gap-1 mt-0.5 text-[11px] text-slate-400">
                      <Phone size={10} />
                      {xe.dienthoai}
                    </div>
                  )}
                </div>

                {/* Right: debt amount */}
                <div className="shrink-0 text-right">
                  <span className="text-xs font-bold text-red-500 tabular-nums">
                    {tienno.toLocaleString("vi-VN")}đ
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}