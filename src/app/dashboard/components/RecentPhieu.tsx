import { ClipboardList, Calendar, ChevronRight } from "lucide-react"

interface Props {
  data: any[]
}

export default function RecentPhieu({ data }: Props) {
  return (
    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-black text-slate-800 text-lg flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-blue-600" />
          Phiếu sửa gần nhất
        </h4>
        <a href="/dashboard/phieu" className="text-blue-600 text-sm font-bold hover:underline flex items-center gap-1">
          Xem tất cả <ChevronRight className="w-4 h-4" />
        </a>
      </div>

      {data.length === 0 ? (
        <p className="text-center text-slate-400 text-sm py-6 italic">Chưa có phiếu nào hôm nay</p>
      ) : (
        <div className="space-y-3">
          {data.map((p) => (
            <div
              key={p.maphieusc}
              className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-slate-100"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center font-black text-blue-600 text-xs font-mono">
                  #{p.maphieusc}
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">
                    {p.xe?.bienso ?? "—"} · {p.xe?.tenchuxe ?? "—"}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-slate-400 font-medium mt-0.5">
                    <Calendar className="w-3 h-3" />
                    {p.ngaysuachua
                      ? new Date(p.ngaysuachua).toLocaleDateString("vi-VN")
                      : "—"}
                  </div>
                </div>
              </div>
              <span className="text-blue-600 font-black text-sm whitespace-nowrap">
                {(p.tongtien ?? 0).toLocaleString()}
                <span className="text-[10px] ml-1 text-blue-400">VND</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}