"use client"

import { ArrowUpDown, ChevronDown, ChevronUp, MoreHorizontal, Printer } from "lucide-react"
import { useState } from "react"
import { PhieuThuData } from "./PhieuThuPrint"
import { formatCurrencyOrDash, formatDate, formatTime, safeNumber } from "@/lib/format"

interface PhieuThuTableProps {
  phieuList: PhieuThuData[]
  onPrint: (data: PhieuThuData) => void
}

type SortKey = "soPhieu" | "ngayLap" | "tienNoCu" | "soTienThu" | "tienNoConLai"
type SortDir = "asc" | "desc"

export default function PhieuThuTable({ phieuList, onPrint }: PhieuThuTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("ngayLap")
  const [sortDir, setSortDir] = useState<SortDir>("desc")
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc")
    else { setSortKey(key); setSortDir("desc") }
  }

  const sorted = [...phieuList].sort((a, b) => {
    let av: any = a[sortKey], bv: any = b[sortKey]
    if (typeof av === "string") { av = av.toLowerCase(); bv = (bv as string).toLowerCase() }
    return sortDir === "asc" ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
  })

  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">

      {/* Toolbar */}
      <div className="px-4 py-2.5 border-b border-slate-100">
        <span className="text-xs text-slate-500">{phieuList.length} phiếu</span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <ColHeader label="Mã phiếu"    sortKey="soPhieu"       current={sortKey} dir={sortDir} onSort={toggleSort} />
              <ColHeader label="Biển số"     sortKey={null}          current={sortKey} dir={sortDir} onSort={toggleSort} />
              <ColHeader label="Chủ xe"      sortKey={null}          current={sortKey} dir={sortDir} onSort={toggleSort} />
              <ColHeader label="Ngày thu"    sortKey="ngayLap"       current={sortKey} dir={sortDir} onSort={toggleSort} />
              <ColHeader label="Nợ trước"    sortKey="tienNoCu"      current={sortKey} dir={sortDir} onSort={toggleSort} align="right" />
              <ColHeader label="Số tiền thu" sortKey="soTienThu"     current={sortKey} dir={sortDir} onSort={toggleSort} align="right" />
              <ColHeader label="Nợ còn lại"  sortKey="tienNoConLai"  current={sortKey} dir={sortDir} onSort={toggleSort} align="right" />
              <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-center whitespace-nowrap">Trạng thái</th>
              <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">Người thu</th>
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 text-center text-xs text-slate-400">
                  Chưa có phiếu thu nào
                </td>
              </tr>
            ) : sorted.map((p, index) => {
              // Build a guaranteed-unique key: prefer soPhieu, fallback to index
              const rowKey = p.soPhieu ? `phieu-${p.soPhieu}` : `phieu-row-${index}`
              return (
                <PhieuRow
                  key={rowKey}
                  rowKey={rowKey}
                  p={p}
                  menuOpen={openMenu === rowKey}
                  onToggleMenu={() => setOpenMenu(openMenu === rowKey ? null : rowKey)}
                  onCloseMenu={() => setOpenMenu(null)}
                  onPrint={() => { onPrint(p); setOpenMenu(null) }}
                />
              )
            })}
          </tbody>
        </table>
      </div>

    </div>
  )
}

// ─── Col Header ──────────────────────────────────────────────────────────────

function ColHeader({
  label, sortKey, current, dir, onSort, align,
}: {
  label: string
  sortKey: SortKey | null
  current: SortKey
  dir: SortDir
  onSort: (k: SortKey) => void
  align?: "right"
}) {
  const active = sortKey && current === sortKey
  return (
    <th
      onClick={() => sortKey && onSort(sortKey)}
      className={`px-4 py-2.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap ${align === "right" ? "text-right" : "text-left"} ${sortKey ? "cursor-pointer select-none hover:text-slate-700" : ""}`}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {sortKey && (
          active
            ? dir === "asc" ? <ChevronUp size={11} className="text-blue-500" /> : <ChevronDown size={11} className="text-blue-500" />
            : <ArrowUpDown size={11} className="text-slate-300" />
        )}
      </span>
    </th>
  )
}

// ─── Row ─────────────────────────────────────────────────────────────────────

function PhieuRow({ p, rowKey, menuOpen, onToggleMenu, onCloseMenu, onPrint }: {
  p: PhieuThuData
  rowKey: string
  menuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
  onPrint: () => void
}) {
  // Sanitize all monetary values before rendering
  const tienNoConLai = safeNumber(p.tienNoConLai)
  const tienNoCu     = safeNumber(p.tienNoCu)
  const soTienThu    = safeNumber(p.soTienThu)
  const isPaid       = tienNoConLai === 0

  const cell = "px-4 py-3 border-b border-slate-100 text-sm align-top"

  return (
    <tr className="hover:bg-slate-50 transition-colors">

      {/* Mã phiếu */}
      <td className={cell}>
        <span className="font-mono font-semibold text-blue-600 text-xs">{p.soPhieu || "—"}</span>
      </td>

      {/* Biển số */}
      <td className={cell}>
        <span className="font-mono text-xs text-slate-700">{p.bienso || "—"}</span>
      </td>

      {/* Chủ xe */}
      <td className={cell}>
        <span className="font-medium text-slate-800 text-xs">{p.tenchuxe || "—"}</span>
      </td>

      {/* Ngày thu */}
      <td className={cell}>
        <div className="text-xs text-slate-700">{formatDate(p.ngayLap)}</div>
        <div className="text-[11px] text-slate-400">{formatTime(p.ngayLap)}</div>
      </td>

      {/* Nợ trước */}
      <td className={`${cell} text-right`}>
        <span className="text-xs font-medium text-red-500">{formatCurrencyOrDash(tienNoCu)}</span>
      </td>

      {/* Số tiền thu */}
      <td className={`${cell} text-right`}>
        <span className="text-xs font-semibold text-emerald-600">{formatCurrencyOrDash(soTienThu)}</span>
      </td>

      {/* Nợ còn lại */}
      <td className={`${cell} text-right`}>
        {isPaid
          ? <span className="text-slate-300 text-xs">—</span>
          : <span className="text-xs font-medium text-amber-600">{formatCurrencyOrDash(tienNoConLai)}</span>
        }
      </td>

      {/* Trạng thái */}
      <td className={`${cell} text-center`}>
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
          isPaid
            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
            : "bg-amber-50 text-amber-600 border-amber-200"
        }`}>
          {isPaid ? "Tất toán" : "Còn nợ"}
        </span>
      </td>

      {/* Người thu */}
      <td className={cell}>
        <span className="text-xs text-slate-600">{p.nguoiThu || "—"}</span>
      </td>

      {/* Action menu */}
      <td className={`${cell} relative`}>
        <button
          onClick={onToggleMenu}
          className="p-1 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Tùy chọn"
        >
          <MoreHorizontal size={14} />
        </button>

        {menuOpen && (
          <div
            className="absolute right-2 top-8 z-20 bg-white border border-slate-200 rounded-md shadow-md overflow-hidden min-w-[130px]"
            onMouseLeave={onCloseMenu}
          >
            <MenuAction icon={<Printer size={12} />} label="In phiếu" onClick={onPrint} />
          </div>
        )}
      </td>

    </tr>
  )
}

function MenuAction({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors"
    >
      {icon} {label}
    </button>
  )
}