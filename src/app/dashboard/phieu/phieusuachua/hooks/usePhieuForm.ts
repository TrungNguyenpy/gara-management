import { useState } from "react"
import {
  createPhieuSuaChua,
  updatePhieuSuaChua,
  getChiTietPhieu,
} from "@/services/phieuService"

export function usePhieuForm(
  vatTu: any[],
  tienCong: any[],
  onSuccess: () => void
) {
  const [selectedXe, setSelectedXe] = useState("")
  const [items, setItems] = useState<any[]>([])
  const [editingPhieu, setEditingPhieu] = useState<any>(null)

  const isEditing = !!editingPhieu

  // Tính tổng tiền
  const total = items.reduce((sum, item) => {
    const vt = vatTu.find((v) => v.mavattu == item.mavattu)
    const tc = tienCong.find((t) => t.matiencong == item.matiencong)
    return sum + ((vt?.dongia || 0) * item.soluong + (tc?.chiphi || 0))
  }, 0)

  // Validate từng dòng
  const validateItems = (): string | null => {
    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      const row = `Dòng ${i + 1}`
      if (!item.mavattu) return `${row}: Chưa chọn vật tư`
      if (!item.matiencong) return `${row}: Chưa chọn tiền công`
      if (!item.soluong || item.soluong <= 0)
        return `${row}: Số lượng phải lớn hơn 0`
    }

    const seen = new Set<string>()
    for (let i = 0; i < items.length; i++) {
      const key = `${items[i].mavattu}-${items[i].matiencong}`
      if (seen.has(key))
        return `Dòng ${i + 1}: Vật tư và tiền công bị trùng với dòng khác`
      seen.add(key)
    }

    return null
  }

  // Validate chung trước submit
  const validateForm = (): string | null => {
    if (!selectedXe) return "Vui lòng chọn xe trước khi lưu"
    if (items.length === 0) return "Vui lòng thêm ít nhất một chi tiết sửa chữa"
    return validateItems()
  }

  // CRUD items
  const addItem = () =>
    setItems([...items, { mavattu: "", soluong: 1, matiencong: "" }])

  const removeItem = (index: number) =>
    setItems(items.filter((_, i) => i !== index))

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items]
    newItems[index] = { ...newItems[index], [field]: value }
    setItems(newItems)
  }

  // Reset form
  const resetForm = () => {
    setEditingPhieu(null)
    setSelectedXe("")
    setItems([])
  }

  // Load phiếu vào form để sửa
  const handleEdit = async (phieu: any) => {
    setEditingPhieu(phieu)
    setSelectedXe(phieu.xe?.bienso || "")

    const { data } = await getChiTietPhieu(phieu.maphieusc)
    setItems(
      (data || []).map((ct: any) => ({
        mavattu: ct.mavattu,
        soluong: ct.soluong,
        matiencong: ct.matiencong,
      }))
    )

    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Submit tạo mới
  const handleSubmit = async () => {
    const error = validateForm()
    if (error) { alert(error); return }

    try {
      await createPhieuSuaChua(selectedXe, items, vatTu, tienCong)
      alert("Tạo phiếu thành công")
      resetForm()
      onSuccess()
    } catch (err) {
      console.error(err)
      alert("Lỗi khi tạo phiếu")
    }
  }

  // Submit cập nhật
  const handleUpdate = async () => {
    const error = validateForm()
    if (error) { alert(error); return }

    try {
      await updatePhieuSuaChua(
        editingPhieu.maphieusc,
        selectedXe,
        items,
        vatTu,
        tienCong
      )
      alert("Cập nhật phiếu thành công")
      resetForm()
      onSuccess()
    } catch (err) {
      console.error(err)
      alert("Lỗi khi cập nhật phiếu")
    }
  }

  return {
    selectedXe, setSelectedXe,
    items, addItem, removeItem, updateItem,
    editingPhieu, isEditing,
    total,
    handleEdit,
    handleSubmit,
    handleUpdate,
    handleCancelEdit: resetForm,
  }
}