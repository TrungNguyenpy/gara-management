import { ChevronRight, ChevronLeft, ChevronRight as ChevronRightIcon } from "lucide-react"

interface Props {
  data: any[]
  loading: boolean
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  onSelectXe: (xe: any) => void
}

export default function XeTable({
  data, loading,
  currentPage, totalPages, onPageChange,
  onSelectXe,
}: Props) {
  return (
    <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Phương tiện</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Chủ xe</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Chi tiết</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              <tr>
                <td colSpan={3} className="text-center py-10 text-slate-400 text-sm">
                  Đang tải...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center py-10 text-slate-400 text-sm">
                  Chưa có xe nào
                </td>
              </tr>
            ) : (
              data.map((xe) => (
                <tr
                  key={xe.bienso}
                  className="group hover:bg-blue-50/40 transition-all cursor-pointer"
                  onClick={() => onSelectXe(xe)}
                >
                  <td className="px-6 py-4">
                    <span className="bg-slate-900 text-white font-mono text-sm px-3 py-1.5 rounded-lg border-2 border-slate-700 shadow-sm">
                      {xe.bienso}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">
                        {xe.tenchuxe.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm">{xe.tenchuxe}</p>
                        <p className="text-[11px] text-slate-500 font-medium">
                          {xe.dienthoai || "Chưa có SĐT"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex p-2 text-slate-300 group-hover:text-blue-600 group-hover:bg-blue-100 rounded-xl transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Phân trang ── */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-slate-50 flex items-center justify-between">
          <p className="text-xs text-slate-400 font-medium">
            Trang <span className="font-black text-slate-600">{currentPage}</span> / {totalPages}
          </p>
          <div className="flex items-center gap-2">
            {/* Prev */}
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Số trang */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const isActive = page === currentPage
              const isNearCurrent = Math.abs(page - currentPage) <= 1
              const isEdge = page === 1 || page === totalPages

              if (!isNearCurrent && !isEdge) {
                // Dấu "..." — chỉ render 1 lần mỗi phía
                if (page === 2 || page === totalPages - 1) {
                  return <span key={page} className="text-slate-300 text-xs px-1">...</span>
                }
                return null
              }

              return (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`w-8 h-8 rounded-xl text-xs font-black transition-all
                    ${isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                      : "text-slate-500 hover:bg-slate-100"
                    }`}
                >
                  {page}
                </button>
              )
            })}

            {/* Next */}
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}