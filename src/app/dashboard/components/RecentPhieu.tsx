import { safeNumber } from "@/lib/format"
import { ArrowUpRight } from "lucide-react"

interface Props {
  data: any[]
}

export default function RecentPhieu({ data }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-900">Phiếu sửa gần nhất</span>
        <a
          href="/dashboard/phieu"
          className="flex items-center gap-0.5 text-[11px] font-semibold text-slate-500 hover:text-slate-800 transition-colors"
        >
          Xem tất cả <ArrowUpRight size={11} />
        </a>
      </div>

      {/* Table */}
      {data.length === 0 ? (
        <div className="py-10 text-center text-xs text-slate-400 italic">Chưa có phiếu nào</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                {["Mã phiếu", "Biển số", "Chủ xe", "Ngày sửa", "Tổng tiền"].map((h, i) => (
                  <th
                    key={i}
                    className={`px-4 py-2.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider ${
                      i === 4 ? "text-right" : "text-left"
                    } whitespace-nowrap`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((p, idx) => {
                const rowKey = p.maphieusc ? `phieu-${p.maphieusc}` : `phieu-idx-${idx}`
                const tongtien = safeNumber(p.tongtien)
                const ngay = p.ngaysuachua
                  ? new Date(p.ngaysuachua).toLocaleDateString("vi-VN", {
                      day: "2-digit", month: "2-digit", year: "numeric",
                    })
                  : "—"

                return (
                  <tr
                    key={rowKey}
                    className="border-b border-slate-50 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-4 py-2.5">
                      <span className="font-mono text-xs font-semibold text-slate-700">
                        #{p.maphieusc ?? "—"}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="font-mono text-xs text-slate-600">
                        {p.xe?.bienso ?? "—"}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-xs text-slate-700">{p.xe?.tenchuxe ?? "—"}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-xs text-slate-500 tabular-nums">{ngay}</span>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <span className="text-xs font-semibold text-slate-800 tabular-nums">
                        {tongtien > 0 ? tongtien.toLocaleString("vi-VN") + "đ" : "—"}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}