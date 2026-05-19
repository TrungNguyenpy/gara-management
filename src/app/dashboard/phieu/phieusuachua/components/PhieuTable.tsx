"use client"

import { Settings2, ChevronRight, ChevronLeft } from "lucide-react"
import { Fragment } from "react"
interface Props {
  phieuList: any[]
  selectedPhieu: any
  chiTiet: any[]
  onSelectPhieu: (phieu: any) => void
  onEdit: (phieu: any) => void
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function PhieuTable({
  phieuList,
  selectedPhieu,
  chiTiet,
  onSelectPhieu,
  onEdit,
  currentPage,
  totalPages,
  onPageChange,
}: Props) {
  return (
    <div className="flex flex-col">
      {/* ── Main Table ── */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {["Mã phiếu", "Biển số", "Chủ xe", "Ngày lập", "Tổng tiền", "Hạng mục", ""].map((h) => (
                <th
                  key={h}
                  className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {phieuList.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-16 text-center text-sm text-slate-400">
                  Chưa có phiếu sửa chữa nào
                </td>
              </tr>
            ) : (
              phieuList.map((p) => {
                const isSelected = selectedPhieu?.maphieusc === p.maphieusc
                return (
                  <Fragment key={p.maphieusc}>
                    <tr
                      key={p.maphieusc}
                      onClick={() => onSelectPhieu(p)}
                      className={`group border-b border-slate-100 cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-slate-50 border-l-2 border-l-slate-900"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      {/* Mã phiếu */}
                      <td className="px-5 py-3">
                        <span className="font-mono text-xs font-semibold text-slate-500">
                          #{String(p.maphieusc).padStart(4, "0")}
                        </span>
                      </td>

                      {/* Biển số */}
                      <td className="px-5 py-3">
                        <span className="inline-block font-mono text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                          {p.xe?.bienso ?? "—"}
                        </span>
                      </td>

                      {/* Chủ xe */}
                      <td className="px-5 py-3">
                        <span className="text-sm font-medium text-slate-700">
                          {p.xe?.tenchuxe ?? "—"}
                        </span>
                      </td>

                      {/* Ngày lập */}
                      <td className="px-5 py-3">
                        <span className="text-xs text-slate-500 tabular-nums">
                          {p.ngaysuachua
                            ? new Date(p.ngaysuachua).toLocaleDateString("vi-VN")
                            : "—"}
                        </span>
                      </td>

                     {/* Tổng tiền */}
                        <td className="px-5 py-3">
                          <span className="text-sm font-semibold text-red-600 tabular-nums">
                            {(p.tongtien ?? 0).toLocaleString("vi-VN")}
                          </span>
                          <span className="ml-1 text-xs text-red-400">đ</span>
                        </td>

                      {/* Hạng mục — hiển thị count nếu có trong chiTiet */}
                      <td className="px-5 py-3">
                        {isSelected && chiTiet.length > 0 ? (
                          <span className="text-xs font-semibold text-slate-600">
                            {chiTiet.length} hạng mục
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); onEdit(p) }}
                            className="opacity-0 group-hover:opacity-100 inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium text-slate-600 hover:bg-slate-100 transition-all"
                          >
                            <Settings2 size={12} />
                            Sửa
                          </button>
                          <ChevronRight
                            className={`w-4 h-4 transition-transform ${
                              isSelected ? "text-slate-700 rotate-90" : "text-slate-300"
                            }`}
                          />
                        </div>
                      </td>
                    </tr>

                    {/* ── Inline Detail Row ── */}
                    {isSelected && chiTiet.length > 0 && (
                      <tr key={`detail-${p.maphieusc}`} className="border-b border-slate-200">
                        <td colSpan={7} className="px-5 pb-4 pt-0 bg-slate-50">
                          <div className="border border-slate-200 rounded overflow-hidden">
                            {/* Detail header */}
                            <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-slate-200">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Chi tiết phiếu #{String(p.maphieusc).padStart(4, "0")}
                              </span>
                              <span className="text-xs font-semibold text-slate-700 tabular-nums">
                                Tổng:{" "}
                                <span className="text-slate-900">
                                  {(p.tongtien ?? 0).toLocaleString("vi-VN")} đ
                                </span>
                              </span>
                            </div>

                            {/* Detail table */}
                            <table className="w-full text-left">
                              <thead>
                                <tr className="bg-slate-50 border-b border-slate-100">
                                  {["Vật tư / Phụ tùng", "Số lượng", "Tiền công", "Thành tiền"].map((h) => (
                                    <th
                                      key={h}
                                      className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400"
                                    >
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {chiTiet.map((ct) => (
                                  <tr
                                    key={ct.mactpsc}
                                    className="border-b border-slate-100 last:border-0"
                                  >
                                    <td className="px-4 py-2.5 text-sm font-medium text-slate-700">
                                      {ct.vattuphutung?.tenvattu ?? "—"}
                                    </td>
                                    <td className="px-4 py-2.5 text-xs font-mono text-slate-500 tabular-nums">
                                      ×{ct.soluong}
                                    </td>
                                    <td className="px-4 py-2.5 text-xs text-slate-500">
                                      {ct.tiencong?.tennoidung ?? "—"}
                                    </td>
                                    <td className="px-4 py-2.5 text-sm font-semibold text-slate-700 tabular-nums">
                                      {(ct.thanhtien ?? 0).toLocaleString("vi-VN")}
                                      <span className="ml-1 text-xs font-normal text-slate-400">đ</span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ── */}
      <div className="flex items-center justify-between border-t border-slate-100 bg-white px-5 py-3">
        <p className="text-xs text-slate-400">
          Trang <span className="font-semibold text-slate-600">{currentPage}</span>{" "}
          / <span className="font-semibold text-slate-600">{totalPages || 1}</span>
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={13} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
            .reduce<(number | "…")[]>((acc, p, i, arr) => {
              if (i > 0 && (arr[i - 1] as number) !== p - 1) acc.push("…")
              acc.push(p)
              return acc
            }, [])
            .map((p, i) =>
              p === "…" ? (
                <span key={`ellipsis-${i}`} className="w-7 text-center text-xs text-slate-400">…</span>
              ) : (
                <button
                  key={p}
                  onClick={() => onPageChange(p as number)}
                  className={`w-7 h-7 rounded text-xs font-medium transition-colors ${
                    p === currentPage
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {p}
                </button>
              )
            )}

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}