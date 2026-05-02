import { AlertTriangle, Phone, ChevronRight } from "lucide-react"

interface Props {
  data: any[]
}

export default function DebtAlert({ data }: Props) {
  return (
    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-black text-slate-800 text-lg flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-500" />
          Xe đang nợ tiền
        </h4>
        <a href="/dashboard/xe" className="text-blue-600 text-sm font-bold hover:underline flex items-center gap-1">
          Xem tất cả <ChevronRight className="w-4 h-4" />
        </a>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-emerald-500 font-bold text-sm">✓ Không có xe nào đang nợ tiền</p>
        </div>
      ) : (
        <div className="space-y-3">
          {data.map((xe) => (
            <div
              key={xe.bienso}
              className="flex items-center justify-between p-4 rounded-2xl bg-rose-50/60 hover:bg-rose-50 border border-rose-100/60 hover:border-rose-200 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-rose-100 flex items-center justify-center font-black text-rose-600 text-xs font-mono">
                  {xe.bienso?.slice(0, 3)}
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">{xe.bienso}</p>
                  <p className="text-xs text-slate-500 font-medium">{xe.tenchuxe}</p>
                  {xe.dienthoai && (
                    <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                      <Phone className="w-3 h-3" />
                      {xe.dienthoai}
                    </div>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-rose-600 font-black text-sm whitespace-nowrap">
                  {(xe.tienno ?? 0).toLocaleString()}
                </p>
                <p className="text-[10px] text-rose-400 font-bold">VND</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}