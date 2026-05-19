"use client"

import { Phone } from "lucide-react"
import { formatCurrency, safeNumber } from "@/lib/format"

interface XeInfoCardProps {
  xe: {
    tenchuxe: string
    bienso: string
    dienthoai: string
    tienno: number
  }
  sotien: number
}

export default function XeInfoCard({ xe, sotien }: XeInfoCardProps) {
  const tienno   = safeNumber(xe.tienno)
  const soTienSafe = safeNumber(sotien)
  const conLai   = tienno - soTienSafe
  const showConLai = soTienSafe > 0 && soTienSafe <= tienno

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden sticky top-6">

      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
        <div className="font-semibold text-slate-800 text-sm">{xe.tenchuxe || "—"}</div>
        <div className="text-xs font-mono text-slate-500 mt-0.5">{xe.bienso || "—"}</div>
      </div>

      {/* Body */}
      <div className="divide-y divide-slate-100">

        <div className="px-4 py-3 flex items-center justify-between">
          <span className="text-xs text-slate-500 flex items-center gap-1.5">
            <Phone size={11} /> Điện thoại
          </span>
          <span className="text-xs font-medium text-slate-700">{xe.dienthoai || "—"}</span>
        </div>

        <div className="px-4 py-3 flex items-center justify-between">
          <span className="text-xs text-slate-500">Nợ hiện tại</span>
          <span className="text-sm font-bold text-red-600">{formatCurrency(tienno)}</span>
        </div>

        {showConLai && (
          <div className="px-4 py-3 flex items-center justify-between bg-emerald-50">
            <span className="text-xs text-emerald-700">Còn lại sau thu</span>
            <span className="text-sm font-bold text-emerald-700">{formatCurrency(conLai)}</span>
          </div>
        )}

      </div>
    </div>
  )
}