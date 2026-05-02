"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { createPhieuThu } from "@/services/phieuThuService"
import { 
  Receipt, 
  Car, 
  User, 
  Phone, 
  Wallet, 
  ArrowRightCircle, 
  AlertTriangle,
  CheckCircle2
} from "lucide-react"
import Combobox from "../phieusuachua/components/Combobox" // Đảm bảo đúng đường dẫn file Combobox bạn đã tạo

export default function PhieuThuPage() {
  const [xeList, setXeList] = useState<any[]>([])
  const [selectedXe, setSelectedXe] = useState<any>(null)
  const [bienso, setBienso] = useState("")
  const [sotien, setSoTien] = useState<number>(0)
  const [loading, setLoading] = useState(false)

  // 🔹 Load danh sách xe
  useEffect(() => {
    fetchXe()
  }, [])

  const fetchXe = async () => {
    const { data } = await supabase.from("xe").select("*")
    setXeList(data || [])
  }

  // 🔹 Khi chọn xe qua Combobox
  const handleSelectXe = (value: string) => {
    setBienso(value)
    const x = xeList.find((item) => item.bienso === value)
    setSelectedXe(x)
  }

  // 🔹 Submit
  const handleSubmit = async () => {
    if (!bienso) return
    if (sotien <= 0 || (selectedXe && sotien > selectedXe.tienno)) return

    setLoading(true)
    try {
      await createPhieuThu(bienso, sotien)
      
      // Reset form
      setSoTien(0)
      setSelectedXe(null)
      setBienso("")
      await fetchXe()
      
      alert("✅ Đã lập phiếu thu thành công!")
    } catch (err: any) {
      alert("❌ Lỗi: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  const xeOptions = xeList
    .filter((x) => x.tienno > 0)
    .map((x) => ({ 
      value: x.bienso, 
      label: `${x.bienso} - ${x.tenchuxe}` 
    }))

  return (
    <div className="p-6 lg:p-10 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center justify-center md:justify-start gap-3">
            <div className="p-2 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-200">
              <Receipt size={28} />
            </div>
            Lập Phiếu Thu Tiền
          </h1>
          <p className="text-slate-500 font-medium mt-2">
            Ghi nhận các khoản thanh toán nợ từ chủ xe trong hệ thống.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          
          {/* CỘT TRÁI: NHẬP LIỆU (3 PHẦN) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 space-y-8">
              
              {/* Chọn xe */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1 flex items-center gap-2">
                  <Car size={14} className="text-blue-500" /> Tìm phương tiện đang nợ
                </label>
                <Combobox
                  options={xeOptions}
                  value={bienso}
                  onChange={(val) => handleSelectXe(String(val))}
                  placeholder="Nhập biển số hoặc tên chủ xe..."
                />
              </div>

              {/* Nhập số tiền */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1 flex items-center gap-2">
                  <Wallet size={14} className="text-emerald-500" /> Số tiền thu thực tế
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={sotien || ""}
                    onChange={(e) => setSoTien(Number(e.target.value))}
                    className="w-full pl-6 pr-16 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-emerald-500/10 font-black text-2xl text-emerald-600 outline-none transition-all placeholder:text-slate-300"
                    placeholder="0"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-slate-400">VND</span>
                </div>
              </div>

              {/* Cảnh báo nợ */}
              {selectedXe && sotien > selectedXe.tienno && (
                <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 flex items-center gap-3 text-rose-600 animate-pulse">
                  <AlertTriangle size={20} />
                  <p className="text-xs font-bold uppercase tracking-tight">Số tiền thu không được vượt quá số nợ!</p>
                </div>
              )}

              {/* Nút Submit */}
              <button
                onClick={handleSubmit}
                disabled={loading || !bienso || sotien <= 0 || (selectedXe && sotien > selectedXe.tienno)}
                className="w-full py-5 bg-slate-900 hover:bg-black disabled:bg-slate-200 disabled:cursor-not-allowed text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-slate-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
              >
                {loading ? "Đang xử lý..." : (
                  <>
                    <CheckCircle2 size={18} /> Xác nhận thu tiền
                  </>
                )}
              </button>
            </div>
          </div>

          {/* CỘT PHẢI: THÔNG TIN TÓM TẮT (2 PHẦN) */}
          <div className="lg:col-span-2">
            {selectedXe ? (
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 space-y-6 sticky top-10">
                <div className="text-center pb-4 border-b border-slate-50">
                   <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
                      <User size={32} />
                   </div>
                   <h3 className="font-black text-slate-800 text-lg">{selectedXe.tenchuxe}</h3>
                   <span className="text-[10px] font-black bg-blue-100 text-blue-600 px-3 py-1 rounded-full uppercase tracking-widest">
                      {selectedXe.bienso}
                   </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-2">
                      <Phone size={14} /> Điện thoại
                    </span>
                    <span className="text-sm font-black text-slate-700">{selectedXe.dienthoai}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-rose-50 rounded-2xl">
                    <span className="text-xs font-black text-rose-500 uppercase tracking-tighter">Nợ hiện tại</span>
                    <span className="text-lg font-black text-rose-600">{selectedXe.tienno.toLocaleString()}đ</span>
                  </div>
                  
                  {sotien > 0 && sotien <= selectedXe.tienno && (
                    <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-2xl border border-dashed border-emerald-200">
                      <div className="text-left">
                        <p className="text-[9px] font-black text-emerald-500 uppercase">Còn lại sau thu</p>
                        <p className="text-lg font-black text-emerald-600">
                          {(selectedXe.tienno - sotien).toLocaleString()}đ
                        </p>
                      </div>
                      <ArrowRightCircle className="text-emerald-400" />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] p-10 text-center flex flex-col items-center justify-center h-full min-h-[300px]">
                <Receipt className="text-slate-200 w-16 h-16 mb-4" />
                <p className="text-slate-400 text-sm font-medium italic">
                  Vui lòng chọn xe để<br />hiển thị thông tin thanh toán
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}