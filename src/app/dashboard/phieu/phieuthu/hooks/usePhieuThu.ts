"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { createPhieuThu, fetchPhieuThuList } from "@/services/phieuThuService"
import { PhieuThuData } from "../components/PhieuThuPrint"

export function usePhieuThu() {
  const [xeList, setXeList] = useState<any[]>([])
  const [selectedXe, setSelectedXe] = useState<any>(null)
  const [bienso, setBienso] = useState("")
  const [sotien, setSoTien] = useState<number>(0)
  const [loading, setLoading] = useState(false)
  const [printData, setPrintData] = useState<PhieuThuData | null>(null)
  const [phieuList, setPhieuList] = useState<PhieuThuData[]>([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetchXe()
    fetchPhieu()
  }, [])

  const fetchXe = async () => {
    const { data } = await supabase.from("xe").select("*")
    setXeList(data || [])
  }

  const fetchPhieu = async () => {
    const data = await fetchPhieuThuList()
    setPhieuList(data || [])
  }

  const handleSelectXe = (value: string) => {
    setBienso(value)
    setSelectedXe(xeList.find((x) => x.bienso === value))
  }

  const isOverDebt = selectedXe && sotien > selectedXe.tienno
  const isSubmitDisabled = loading || !bienso || sotien <= 0 || !!isOverDebt

  const handleSubmit = async () => {
    if (isSubmitDisabled) return
    setLoading(true)
    try {
      const phieu = await createPhieuThu(bienso, sotien)
      setPrintData(phieu)
      setSoTien(0)
      setSelectedXe(null)
      setBienso("")
      await fetchXe()
      await fetchPhieu()
    } catch (err: any) {
      alert("❌ Lỗi: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handlePrintExisting = (data: PhieuThuData) => {
    setPrintData(data)
  }

  const xeOptions = xeList
    .filter((x) => x.tienno > 0)
    .map((x) => ({ value: x.bienso, label: `${x.bienso} - ${x.tenchuxe}` }))

  return {
    xeOptions, selectedXe, bienso, sotien, loading,
    isOverDebt, isSubmitDisabled, printData,
    phieuList, search, setSearch,
    handleSelectXe, setSoTien, handleSubmit,
    closePrint: () => setPrintData(null),
    handlePrintExisting,
  }
}