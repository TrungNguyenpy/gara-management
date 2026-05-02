"use client"

import { useEffect, useState } from "react"
import {
  getVatTu,
  createVatTu,
  updateVatTu,
  deleteVatTu,
} from "@/services/vatTuService"
import { 
  Package, 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  DollarSign, 
  Box,
  AlertCircle,
  RotateCcw
} from "lucide-react"

export default function VatTuPage() {
  const [page, setPage] = useState(1)
  const [limit] = useState(8) // Tăng lên 8 để tận dụng không gian bảng
  const [total, setTotal] = useState(0)
  const [list, setList] = useState<any[]>([])
  const [form, setForm] = useState({
    tenvattu: "",
    dongia: 0,
    soluongton: 0,
  })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    const { data, count } = await getVatTu(page, limit)
    setList(data || [])
    setTotal(count || 0)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [page])

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    if (!form.tenvattu) return alert("Vui lòng nhập tên vật tư")
    
    try {
      if (editingId) {
        await updateVatTu(editingId, form)
      } else {
        await createVatTu(form)
      }
      resetForm()
      fetchData()
    } catch (err) {
      alert("Lỗi thao tác hệ thống")
    }
  }

  const handleEdit = (item: any) => {
    setForm(item)
    setEditingId(item.mavattu)
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Bạn chắc chắn muốn xóa phụ tùng này?")) return
    await deleteVatTu(id)
    fetchData()
  }

  const resetForm = () => {
    setForm({ tenvattu: "", dongia: 0, soluongton: 0 })
    setEditingId(null)
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <div className="p-6 lg:p-10 bg-[#F8FAFC] min-h-screen">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <div className="p-2 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-200">
              <Package size={28} />
            </div>
            Quản Lý Vật Tư & Phụ Tùng
          </h1>
          <p className="text-slate-500 font-medium mt-1">Cập nhật đơn giá và kiểm soát tồn kho linh kiện.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 2. BẢNG DANH SÁCH (Bên trái - 2 phần) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-100">
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Mã</th>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Tên phụ tùng</th>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Đơn giá</th>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Tồn kho</th>
                    <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {loading ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-400 font-medium italic">Đang tải dữ liệu...</td></tr>
                  ) : list.map((item) => (
                    <tr key={item.mavattu} className="hover:bg-indigo-50/30 transition-colors group">
                      <td className="px-6 py-4 font-bold text-slate-400">#{item.mavattu}</td>
                      <td className="px-6 py-4 font-black text-slate-700">{item.tenvattu}</td>
                      <td className="px-6 py-4 text-right font-black text-indigo-600">
                        {Number(item.dongia).toLocaleString()} <span className="text-[10px] text-slate-400 font-normal">đ</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-[11px] font-black ${
                          item.soluongton < 5 ? "bg-rose-100 text-rose-600" : "bg-emerald-100 text-emerald-600"
                        }`}>
                          {item.soluongton}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleEdit(item)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-xl transition-all">
                            <Edit3 size={16} />
                          </button>
                          <button onClick={() => handleDelete(item.mavattu)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-all">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="p-6 border-t border-slate-50 flex items-center justify-between">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Trang {page} / {totalPages || 1}
              </p>
              <div className="flex gap-2">
                <button
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                  className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-30 hover:bg-slate-50 transition-all shadow-sm"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                  className="p-2 bg-white border border-slate-200 rounded-xl disabled:opacity-30 hover:bg-slate-50 transition-all shadow-sm"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. FORM NHẬP LIỆU (Bên phải - 1 phần) */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8 space-y-6 sticky top-10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
                {editingId ? <Edit3 className="text-amber-500" size={20} /> : <Plus className="text-indigo-600" size={20} />}
                {editingId ? "Cập nhật vật tư" : "Thêm vật tư mới"}
              </h2>
              {editingId && (
                <button onClick={resetForm} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <RotateCcw size={16} />
                </button>
              )}
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Tên phụ tùng</label>
                <div className="relative">
                  <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input
                    name="tenvattu"
                    value={form.tenvattu}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-indigo-500/10 font-bold text-slate-700 outline-none transition-all placeholder:text-slate-300"
                    placeholder="VD: Nhớt Castrol..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Đơn giá</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input
                      name="dongia"
                      type="number"
                      value={form.dongia}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-indigo-500/10 font-black text-indigo-600 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Tồn kho</label>
                  <div className="relative">
                    <Box className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input
                      name="soluongton"
                      type="number"
                      value={form.soluongton}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-indigo-500/10 font-black text-slate-700 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {editingId ? (
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSubmit}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-black text-[13px] uppercase tracking-widest shadow-lg shadow-amber-200 transition-all active:scale-[0.98]"
                  >
                    Lưu cập nhật
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-6 bg-slate-100 text-slate-400 py-4 rounded-2xl font-black text-[13px] uppercase tracking-widest hover:bg-slate-200 transition-all"
                  >
                    Hủy
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-black text-[13px] uppercase tracking-widest shadow-xl shadow-indigo-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <Plus size={18} /> Thêm vào kho
                </button>
              )}
            </div>

            {form.soluongton < 5 && form.soluongton > 0 && (
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-3 text-amber-700">
                <AlertCircle size={20} className="mt-0.5 shrink-0" />
                <p className="text-[11px] font-bold leading-relaxed uppercase">
                  Cảnh báo: Số lượng tồn kho đang ở mức thấp!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}