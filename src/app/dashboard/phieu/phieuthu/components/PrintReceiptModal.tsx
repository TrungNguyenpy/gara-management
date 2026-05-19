"use client"

import { useRef } from "react"
import { X, Printer } from "lucide-react"
import PhieuThuPrint, { PhieuThuData } from "./PhieuThuPrint"

interface PrintReceiptModalProps {
  data: PhieuThuData
  onClose: () => void
}

export default function PrintReceiptModal({ data, onClose }: PrintReceiptModalProps) {
  const printRef = useRef<HTMLDivElement>(null)

  const handlePrint = () => {
    const content = printRef.current
    if (!content) return

    const printWindow = window.open("", "_blank", "width=900,height=700")
    if (!printWindow) return

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="vi">
        <head>
          <meta charset="UTF-8" />
          <title>Phiếu Thu - ${data.soPhieu}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { background: #fff; }
            @media print {
              body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
              @page { size: A5 landscape; margin: 0; }
            }
          </style>
        </head>
        <body>
          ${content.outerHTML}
          <script>
            window.onload = () => { window.print(); window.close(); }
          </script>
        </body>
      </html>
    `)
    printWindow.document.close()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-lg border border-slate-200 w-full max-w-4xl flex flex-col overflow-hidden shadow-xl"
        style={{ maxHeight: "90vh" }}>

        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50 flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-800">Xem trước phiếu thu</span>
            <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
              {data.soPhieu}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-black text-white rounded-md text-xs font-semibold transition-colors"
            >
              <Printer size={13} /> In phiếu
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-md hover:bg-slate-200 text-slate-500 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Preview */}
        <div className="overflow-auto flex-1 bg-slate-100 p-6 flex justify-center">
          <div className="shadow-md rounded overflow-hidden" style={{ width: "fit-content" }}>
            <PhieuThuPrint ref={printRef} data={data} />
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-slate-200 flex items-center justify-between flex-shrink-0">
          <p className="text-xs text-slate-400">Khổ A5 ngang · Đen trắng hoặc màu</p>
          <button onClick={onClose} className="text-xs text-slate-400 hover:text-slate-600 transition-colors">
            Đóng
          </button>
        </div>

      </div>
    </div>
  )
}