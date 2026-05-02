import { useEffect, useState } from "react"
import {
  getXe,
  getVatTu,
  getTienCong,
  getPhieuSuaChua,
  getChiTietPhieu,
} from "@/services/phieuService"

// 🔹 Fix #1: đặt ngoài hook, tránh tạo lại mỗi lần re-render
const ITEMS_PER_PAGE = 10

export function usePhieuData() {
  const [xe, setXe] = useState<any[]>([])
  const [vatTu, setVatTu] = useState<any[]>([])
  const [tienCong, setTienCong] = useState<any[]>([])
  const [phieuList, setPhieuList] = useState<any[]>([])
  const [selectedPhieu, setSelectedPhieu] = useState<any>(null)
  const [chiTiet, setChiTiet] = useState<any[]>([])
  const [currentPage, setCurrentPage] = useState(1)

  // Tính toán phân trang
  const totalPages = Math.ceil(phieuList.length / ITEMS_PER_PAGE)
  const pagedPhieu = phieuList.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  // 🔹 Fix #2: fetchPhieu khai báo TRƯỚC useEffect để tránh "used before defined"
  const fetchPhieu = async () => {
    const { data } = await getPhieuSuaChua()
    setPhieuList(data || [])
    setCurrentPage(1)
  }

  // Load danh mục + phiếu song song
  useEffect(() => {
    const fetchDanhMuc = async () => {
      const [{ data: xeData }, { data: vtData }, { data: tcData }] =
        await Promise.all([getXe(), getVatTu(), getTienCong()])

      setXe(xeData || [])
      setVatTu(vtData || [])
      setTienCong(tcData || [])
    }

    fetchDanhMuc()
    fetchPhieu()
  }, [])

  // Xem chi tiết phiếu
  const handleSelectPhieu = async (phieu: any) => {
    setSelectedPhieu(phieu)
    const { data } = await getChiTietPhieu(phieu.maphieusc)
    setChiTiet(data || [])
  }

  return {
    xe, vatTu, tienCong,
    phieuList, fetchPhieu,
    selectedPhieu, chiTiet, handleSelectPhieu,
    pagedPhieu, currentPage, totalPages, setCurrentPage,
  }
}