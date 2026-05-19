"use client"

import { AlertTriangle, Car, CheckCircle2, Wallet } from "lucide-react"
import Combobox from "../../phieusuachua/components/Combobox"

interface PhieuThuFormProps {
  xeOptions: { value: string; label: string }[]
  bienso: string
  sotien: number
  loading: boolean
  isOverDebt: boolean
  isSubmitDisabled: boolean
  onSelectXe: (value: string) => void
  onChangeSoTien: (value: number) => void
  onSubmit: () => void
}

export default function PhieuThuForm({
  xeOptions,
  bienso,
  sotien,
  loading,
  isOverDebt,
  isSubmitDisabled,
  onSelectXe,
  onChangeSoTien,
  onSubmit,
}: PhieuThuFormProps) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-100">

      {/* Chọn xe */}
      <div className="p-5 space-y-2">
        <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Car size={12} className="text-slate-400" /> Phương tiện
        </label>
        <Combobox
          options={xeOptions}
          value={bienso}
          onChange={(val) => onSelectXe(String(val))}
          placeholder="Chọn biển số xe..."
        />
      </div>

      {/* Nhập số tiền */}
      <div className="p-5 space-y-2">
        <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Wallet size={12} className="text-slate-400" /> Số tiền thu (VND)
        </label>
        <div className="relative">
          <input
            type="number"
            value={sotien || ""}
            onChange={(e) => onChangeSoTien(Number(e.target.value))}
            className={`w-full pl-3 pr-14 py-2 border rounded-md text-sm font-semibold text-slate-800 outline-none transition-colors placeholder:text-slate-300 focus:ring-2 focus:ring-slate-900/10 ${
              isOverDebt
                ? "border-red-300 bg-red-50 focus:ring-red-200"
                : "border-slate-200 bg-white"
            }`}
            placeholder="0"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">VND</span>
        </div>
      </div>

      {/* Cảnh báo vượt nợ */}
      {isOverDebt && (
        <div className="px-5 py-3 bg-red-50 flex items-center gap-2 text-red-600">
          <AlertTriangle size={13} className="shrink-0" />
          <p className="text-xs font-medium">Số tiền thu không được vượt quá số nợ hiện tại</p>
        </div>
      )}

      {/* Submit */}
      <div className="p-5">
        <button
          onClick={onSubmit}
          disabled={isSubmitDisabled}
          className="w-full py-2.5 bg-slate-900 hover:bg-black disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed text-white rounded-md text-sm font-semibold transition-colors flex items-center justify-center gap-2"
        >
          {loading ? "Đang xử lý..." : (
            <><CheckCircle2 size={14} /> Xác nhận thu tiền</>
          )}
        </button>
      </div>

    </div>
  )
}