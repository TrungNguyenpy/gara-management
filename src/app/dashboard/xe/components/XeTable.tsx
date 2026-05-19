import { ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react"

interface Props {
  data: any[]
  loading: boolean
  currentPage: number
  totalPages: number
  totalCount?: number
  onPageChange: (page: number) => void
  onSelectXe: (xe: any) => void
}

function formatDate(val?: string) {
  if (!val) return null
  const d = new Date(val)
  return isNaN(d.getTime()) ? null : d.toLocaleDateString("vi-VN")
}

function formatCurrency(val?: number) {
  if (!val || val === 0) return null
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(val)
}

function Avatar({ name }: { name: string }) {
  const initials = name?.slice(0, 1)?.toUpperCase() || "?"
  return (
    <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-slate-100 text-slate-500 text-[10px] font-bold shrink-0 select-none">
      {initials}
    </span>
  )
}

const TH = ({
  children,
  right,
  sortable,
}: {
  children: React.ReactNode
  right?: boolean
  sortable?: boolean
}) => (
  <th
    className={`h-9 px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider select-none whitespace-nowrap border-b border-slate-200 bg-slate-50 ${right ? "text-right" : "text-left"}`}
  >
    <span className={`inline-flex items-center gap-1 ${sortable ? "cursor-pointer hover:text-slate-600" : ""}`}>
      {children}
      {sortable && <ArrowUpDown className="w-3 h-3 opacity-40" />}
    </span>
  </th>
)

export default function XeTable({
  data,
  loading,
  currentPage,
  totalPages,
  totalCount,
  onPageChange,
  onSelectXe,
}: Props) {
  return (
    <div className="flex flex-col h-full">
      {/* Table wrapper */}
      <div className="border border-slate-200 rounded-md overflow-hidden bg-white flex-1">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <TH>Biển số</TH>
                <TH>Chủ xe</TH>
                <TH>SĐT</TH>
                <TH>Hiệu xe</TH>
                <TH right sortable>Tiền nợ</TH>
                <TH>Ngày tiếp nhận</TH>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <div className="inline-flex flex-col items-center gap-2">
                      <div className="w-5 h-5 border-2 border-slate-200 border-t-slate-500 rounded-full animate-spin" />
                      <span className="text-xs text-slate-400">Đang tải dữ liệu...</span>
                    </div>
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <div className="inline-flex flex-col items-center gap-1">
                      <span className="text-sm text-slate-400">Không có xe nào</span>
                      <span className="text-xs text-slate-300">Thêm xe mới để bắt đầu</span>
                    </div>
                  </td>
                </tr>
              ) : (
                data.map((xe, idx) => {
                  const debt = formatCurrency(xe.tienno)
                  const date = formatDate(xe.ngaytiepnhan)
                  return (
                    <tr
                      key={xe.bienso}
                      onClick={() => onSelectXe(xe)}
                      className={`group cursor-pointer transition-colors hover:bg-blue-50/50 border-b border-slate-100 last:border-0 ${idx % 2 === 1 ? "bg-slate-50/40" : "bg-white"}`}
                    >
                      {/* Biển số */}
                      <td className="px-3 py-2.5">
                        <code className="text-[12.5px] font-semibold text-slate-900 bg-slate-100 group-hover:bg-white px-1.5 py-0.5 rounded tracking-wider transition-colors">
                          {xe.bienso}
                        </code>
                      </td>

                      {/* Chủ xe */}
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <Avatar name={xe.tenchuxe} />
                          <span className="text-sm font-medium text-slate-800 whitespace-nowrap">{xe.tenchuxe || "—"}</span>
                        </div>
                      </td>

                      {/* SĐT */}
                      <td className="px-3 py-2.5">
                        <span className="text-sm text-slate-500 tabular-nums">{xe.dienthoai || <em className="not-italic text-slate-300">—</em>}</span>
                      </td>

                      {/* Hiệu xe */}
                      <td className="px-3 py-2.5">
                        {xe.tenhieuxe ? (
                          <span className="inline-flex items-center text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                            {xe.tenhieuxe}
                          </span>
                        ) : (
                          <em className="not-italic text-slate-300 text-sm">—</em>
                        )}
                      </td>

                      {/* Tiền nợ */}
                      <td className="px-3 py-2.5 text-right">
                        {debt ? (
                          <span className="text-sm font-semibold text-red-600 tabular-nums">{debt}</span>
                        ) : (
                          <span className="text-sm text-slate-300">—</span>
                        )}
                      </td>

                      {/* Ngày tiếp nhận */}
                      <td className="px-3 py-2.5">
                        {date ? (
                          <span className="text-sm text-slate-500 tabular-nums">{date}</span>
                        ) : (
                          <em className="not-italic text-slate-300 text-sm">—</em>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-3 px-1">
          <span className="text-xs text-slate-400 tabular-nums">
            {totalCount !== undefined && (
              <>{totalCount} xe · </>
            )}
            Trang {currentPage}/{totalPages}
          </span>

          <div className="flex items-center gap-1">
            <NavBtn onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
              <ChevronLeft className="w-3.5 h-3.5" />
            </NavBtn>

            {buildPageWindows(currentPage, totalPages).map((item, i) =>
              item === "…" ? (
                <span key={`gap-${i}`} className="w-7 text-center text-xs text-slate-300">…</span>
              ) : (
                <NavBtn
                  key={item}
                  onClick={() => onPageChange(item as number)}
                  active={item === currentPage}
                >
                  {item}
                </NavBtn>
              )
            )}

            <NavBtn onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
              <ChevronRight className="w-3.5 h-3.5" />
            </NavBtn>
          </div>
        </div>
      )}
    </div>
  )
}

function buildPageWindows(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages: (number | "…")[] = [1]
  if (current > 3) pages.push("…")
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) pages.push(p)
  if (current < total - 2) pages.push("…")
  pages.push(total)
  return pages
}

function NavBtn({
  children, onClick, disabled, active,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  active?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`min-w-[28px] h-7 px-1.5 rounded text-xs font-medium transition-colors
        ${active
          ? "bg-slate-900 text-white"
          : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"}
        disabled:opacity-25 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  )
}