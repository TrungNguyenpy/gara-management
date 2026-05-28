"use client"

import { useEffect, useState } from "react"
import {
  getAllThamSo,
  updateThamSo,
} from "@/services/thamSoService"

interface ThamSo {
  mathamso: number
  tenthamso: string
  giatri: number
}

const RULE_LABELS: Record<string, string> = {
  SoXeToiDaNgay: "Số xe tối đa mỗi ngày",
  TiLeDonGiaBan: "Tỉ lệ đơn giá bán",
}

export default function AdminRulesPage() {
  const [rules, setRules] = useState<ThamSo[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch dữ liệu
  const fetchRules = async () => {
    setLoading(true)

    try {
      const { data, error } = await getAllThamSo()

      if (error) {
        console.error(error)
        alert("Lỗi tải dữ liệu")
        return
      }

      setRules(data || [])
    } catch (err) {
      console.error(err)
      alert("Có lỗi xảy ra")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRules()
  }, [])

  // Update state khi nhập input
  const handleChange = (
    mathamso: number,
    value: string
  ) => {
    setRules((prev) =>
      prev.map((r) =>
        r.mathamso === mathamso
          ? {
              ...r,
              giatri: Number(value),
            }
          : r
      )
    )
  }

  // Save DB
  const handleSave = async (
    mathamso: number,
    giatri: number
  ) => {
    if (giatri <= 0) {
      alert("Giá trị phải lớn hơn 0")
      return
    }

    try {
      const { error } = await updateThamSo(
        mathamso,
        giatri
      )

      if (error) {
        console.error(error)
        alert("Lỗi cập nhật")
        return
      }

      alert("Cập nhật thành công")
    } catch (err) {
      console.error(err)
      alert("Có lỗi xảy ra")
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        Loading...
      </div>
    )
  }

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-3xl font-black text-slate-800">
          Quản lý quy định
        </h1>

        <p className="text-slate-500 mt-1">
          Chỉnh sửa các tham số và luật của hệ thống
        </p>
      </div>

      {rules.map((rule) => (
        <div
          key={rule.mathamso}
          className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between shadow-sm"
        >
          {/* Tên luật */}
          <div>
            <div className="font-bold text-slate-800">
              {RULE_LABELS[rule.tenthamso] ||
                rule.tenthamso}
            </div>

            <div className="text-sm text-slate-400 mt-1">
              {rule.tenthamso}
            </div>
          </div>

          {/* Input */}
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={rule.giatri}
              onChange={(e) =>
                handleChange(
                  rule.mathamso,
                  e.target.value
                )
              }
              className="w-32 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={() =>
                handleSave(
                  rule.mathamso,
                  rule.giatri
                )
              }
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-semibold transition-colors"
            >
              Lưu
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}