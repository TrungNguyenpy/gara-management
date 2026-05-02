import { useEffect, useState } from "react"
import { getAllXe, getAllHieuXe, createXe, deleteXe, updateXe } from "@/services/xeService"

const ITEMS_PER_PAGE = 10

const defaultForm = {
  bienso: "",
  tenchuxe: "",
  mahieuxe: "",
  dienthoai: "",
  diachi: "",
  ngaytiepnhan: new Date().toISOString().split("T")[0],
  tienno: 0,
}

export function useXeData() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [hieuXes, setHieuXes] = useState<any[]>([])

  // Panel chi tiết / sửa
  const [selectedXe, setSelectedXe] = useState<any | null>(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)

  // Form thêm mới
  const [form, setForm] = useState(defaultForm)

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE)
  const pagedData = data.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  // ── Fetch ──
  const fetchData = async () => {
    setLoading(true)
    try {
      const { data: xeData } = await getAllXe()
      setData(xeData || [])
      setCurrentPage(1) // Reset về trang 1 khi reload
    } catch (err) {
      console.error("Lỗi lấy dữ liệu xe:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    const fetchHieuXes = async () => {
      const { data } = await getAllHieuXe()
      setHieuXes(data || [])
    }
    fetchHieuXes()
  }, [])

  // ── Validation ──
  const isValidPhone = (phone: string) =>
    /^(0|\+84)[0-9]{9}$/.test(phone)

  const isDuplicateBienSo = (bienso: string) =>
    data.some((x) => x.bienso.toLowerCase() === bienso.toLowerCase())

  // ── CRUD ──
  const handleCreate = async () => {
    if (!form.bienso || !form.tenchuxe)
      return alert("Vui lòng nhập Biển số và Tên chủ xe")

    if (isDuplicateBienSo(form.bienso))
      return alert("Biển số đã tồn tại!")

    if (form.dienthoai && !isValidPhone(form.dienthoai))
      return alert("Số điện thoại không hợp lệ!")

    try {
      await createXe(form)
      setForm(defaultForm)
      await fetchData()
    } catch {
      alert("Lỗi khi thêm xe")
    }
  }

  const handleDelete = async (bienso: string) => {
    if (!confirm(`Bạn có chắc muốn xóa xe ${bienso}?`)) return
    await deleteXe(bienso)
    setIsPanelOpen(false)
    await fetchData()
  }

  const handleSaveUpdate = async () => {
    if (!selectedXe) return

    if (selectedXe.dienthoai && !isValidPhone(selectedXe.dienthoai))
      return alert("Số điện thoại không hợp lệ!")

    const isDuplicate = data.some(
      (x) => x.bienso === selectedXe.bienso && x !== selectedXe
    )
    if (isDuplicate) return alert("Biển số bị trùng!")

    const { bienso, ...updateData } = selectedXe

    try {
      await updateXe(bienso, updateData)
      setIsPanelOpen(false)
      await fetchData()
    } catch {
      alert("Lỗi khi cập nhật")
    }
  }

  const openDetail = (xe: any) => {
    setSelectedXe({ ...xe })
    setIsPanelOpen(true)
  }

  return {
    // Data
    data, loading, hieuXes,
    pagedData, currentPage, totalPages,
    setCurrentPage,

    // Form thêm mới
    form, setForm,

    // Panel
    selectedXe, setSelectedXe,
    isPanelOpen, setIsPanelOpen,

    // Actions
    openDetail,
    handleCreate,
    handleDelete,
    handleSaveUpdate,
  }
}