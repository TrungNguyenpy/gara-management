"use client"

import { Receipt } from "lucide-react"

export default function EmptyState() {
  return (
    <div className="border border-dashed border-slate-200 rounded-lg p-8 text-center flex flex-col items-center justify-center h-full min-h-[240px] bg-white">
      <Receipt className="text-slate-300 w-8 h-8 mb-3" />
      <p className="text-slate-400 text-xs">
        Chọn xe để xem thông tin thanh toán
      </p>
    </div>
  )
}