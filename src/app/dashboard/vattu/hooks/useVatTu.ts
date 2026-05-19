"use client"

import { useEffect, useState } from "react"
import {
  getVatTu,
  createVatTu,
  updateVatTu,
  deleteVatTu,
} from "@/services/vatTuService"

import { VatTu } from "@/types/vattu"

const LIMIT = 8

type FilterStatus = "all" | "low" | "ok"

export function useVatTu() {
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [list, setList] = useState<VatTu[]>([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all")

  const fetchData = async () => {
    setLoading(true)

    try {
      const { data, count } = await getVatTu(page, LIMIT, search, filterStatus)

      setList(data || [])
      setTotal(count || 0)
    } finally {
      setLoading(false)
    }
  }

  // Reset về trang 1 khi search hoặc filter thay đổi
  useEffect(() => {
    setPage(1)
  }, [search, filterStatus])

  useEffect(() => {
    fetchData()
  }, [page, search, filterStatus])

  const createItem = async (payload: VatTu) => {
    await createVatTu(payload)
    await fetchData()
  }

  const updateItem = async (id: number, payload: VatTu) => {
    await updateVatTu(id, payload)
    await fetchData()
  }

  const deleteItem = async (id: number) => {
    await deleteVatTu(id)
    await fetchData()
  }

  return {
    page,
    setPage,
    total,
    list,
    loading,
    limit: LIMIT,
    totalPages: Math.ceil(total / LIMIT),
    search,
    setSearch,
    filterStatus,
    setFilterStatus,

    fetchData,
    createItem,
    updateItem,
    deleteItem,
  }
}