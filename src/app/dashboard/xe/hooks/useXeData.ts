import { useEffect, useState, useMemo } from "react"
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

  // Search + filter (được điều khiển từ page)
  const [search, setSearch] = useState("")
  const [debtFilter, setDebtFilter] = useState<"all" | "debt" | "clear">("all")

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1)

  // ── Derived: filtered data ──
  const filteredData = useMemo(() => {
    let result = data

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      result = result.filter(
        (x) =>
          x.bienso?.toLowerCase().includes(q) ||
          x.tenchuxe?.toLowerCase().includes(q) ||
          x.dienthoai?.includes(q)
      )
    }

    if (debtFilter === "debt") result = result.filter((x) => x.tienno > 0)
    if (debtFilter === "clear") result = result.filter((x) => !x.tienno || x.tienno === 0)

    return result
  }, [data, search, debtFilter])

  const totalPages = Math.max(1, Math.ceil(filteredData.length / ITEMS_PER_PAGE))

  // Reset về trang 1 khi filter/search thay đổi
  useEffect(() => {
    setCurrentPage(1)
  }, [search, debtFilter])

  const pagedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  // ── Fetch ──
  const fetchData = async () => {
    setLoading(true)
    try {
      const { data: xeData } = await getAllXe()
      setData(xeData || [])
      setCurrentPage(1)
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
    } catch (err: any) {
      alert(err.message || "Lỗi khi thêm xe")
    }
  }

  const handleDelete = async (bienso: string) => {
    // Confirm dialog đã được xử lý trong XePanel (double-confirm UX)
    // Gọi thẳng API ở đây
    await deleteXe(bienso)
    setIsPanelOpen(false)
    await fetchData()
  }

  const handleSaveUpdate = async () => {
    if (!selectedXe) return

    if (selectedXe.dienthoai && !isValidPhone(selectedXe.dienthoai))
      return alert("Số điện thoại không hợp lệ!")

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
    // Raw data (cho stats)
    allData: data,

    // Filtered + paged
    filteredData,
    pagedData,
    loading,
    hieuXes,

    // Pagination
    currentPage,
    totalPages,
    setCurrentPage,

    // Search & filter state (lifted vào hook để sync với pagination)
    search,
    setSearch,
    debtFilter,
    setDebtFilter,

    // Form thêm mới
    form,
    setForm,

    // Panel
    selectedXe,
    setSelectedXe,
    isPanelOpen,
    setIsPanelOpen,

    // Actions
    openDetail,
    handleCreate,
    handleDelete,
    handleSaveUpdate,
  }
}