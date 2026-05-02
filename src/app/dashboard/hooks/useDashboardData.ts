import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"

export function useDashboardData() {
  const [loading, setLoading] = useState(true)

  // Stats
  const [totalXe, setTotalXe] = useState(0)
  const [doanhThuHomNay, setDoanhThuHomNay] = useState(0)
  const [soPhieuHomNay, setSoPhieuHomNay] = useState(0)
  const [doanhThuHomQua, setDoanhThuHomQua] = useState(0)
  const [soPhieuHomQua, setSoPhieuHomQua] = useState(0)

  // Sections
  const [recentPhieu, setRecentPhieu] = useState<any[]>([])
  const [debtXe, setDebtXe] = useState<any[]>([])
  const [revenueByMonth, setRevenueByMonth] = useState<{ thang: string; doanhthu: number }[]>([])

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true)

      const today = new Date()
      const todayStr = today.toISOString().split("T")[0]           // "2026-05-01"
      const yesterday = new Date(today)
      yesterday.setDate(today.getDate() - 1)
      const yesterdayStr = yesterday.toISOString().split("T")[0]

      // Đầu năm để lấy doanh thu 12 tháng
      const firstDayOfYear = `${today.getFullYear()}-01-01`

      await Promise.all([
        // 1. Tổng số xe
        supabase.from("xe").select("bienso", { count: "exact", head: true })
          .then(({ count }) => setTotalXe(count || 0)),

        // 2. Doanh thu + số phiếu hôm nay
        supabase.from("phieusuachua")
          .select("tongtien")
          .gte("ngaysuachua", `${todayStr}T00:00:00`)
          .lte("ngaysuachua", `${todayStr}T23:59:59`)
          .then(({ data }) => {
            const list = data || []
            setSoPhieuHomNay(list.length)
            setDoanhThuHomNay(list.reduce((s, p) => s + (p.tongtien ?? 0), 0))
          }),

        // 3. Doanh thu + số phiếu hôm qua (để tính % thay đổi)
        supabase.from("phieusuachua")
          .select("tongtien")
          .gte("ngaysuachua", `${yesterdayStr}T00:00:00`)
          .lte("ngaysuachua", `${yesterdayStr}T23:59:59`)
          .then(({ data }) => {
            const list = data || []
            setSoPhieuHomQua(list.length)
            setDoanhThuHomQua(list.reduce((s, p) => s + (p.tongtien ?? 0), 0))
          }),

        // 4. Phiếu sửa gần nhất (5 phiếu)
        supabase.from("phieusuachua")
          .select("*, xe(bienso, tenchuxe)")
          .order("ngaysuachua", { ascending: false })
          .limit(5)
          .then(({ data }) => setRecentPhieu(data || [])),

        // 5. Xe có nợ tiền (sắp xếp nợ nhiều nhất lên đầu)
        supabase.from("xe")
          .select("bienso, tenchuxe, dienthoai, tienno")
          .gt("tienno", 0)
          .order("tienno", { ascending: false })
          .limit(5)
          .then(({ data }) => setDebtXe(data || [])),

        // 6. Doanh thu theo tháng trong năm hiện tại
        supabase.from("phieusuachua")
          .select("ngaysuachua, tongtien")
          .gte("ngaysuachua", firstDayOfYear)
          .then(({ data }) => {
            const map: Record<string, number> = {}
            ;(data || []).forEach((p) => {
              const thang = p.ngaysuachua?.slice(0, 7) // "2026-01"
              if (!thang) return
              map[thang] = (map[thang] || 0) + (p.tongtien ?? 0)
            })
            // Tạo đủ 12 tháng kể cả tháng chưa có doanh thu
            const result = Array.from({ length: today.getMonth() + 1 }, (_, i) => {
              const m = String(i + 1).padStart(2, "0")
              const key = `${today.getFullYear()}-${m}`
              return { thang: `T${i + 1}`, doanhthu: map[key] || 0 }
            })
            setRevenueByMonth(result)
          }),
      ])

      setLoading(false)
    }

    fetchAll()
  }, [])

  // Tính % thay đổi so với hôm qua
  const calcChange = (today: number, yesterday: number) => {
    if (yesterday === 0) return today > 0 ? "+100%" : "0%"
    const pct = ((today - yesterday) / yesterday) * 100
    return `${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%`
  }

  const doanhThuChange = calcChange(doanhThuHomNay, doanhThuHomQua)
  const phieuChange = soPhieuHomNay - soPhieuHomQua

  return {
    loading,
    totalXe,
    doanhThuHomNay, doanhThuChange,
    soPhieuHomNay, phieuChange,
    recentPhieu,
    debtXe,
    revenueByMonth,
  }
}