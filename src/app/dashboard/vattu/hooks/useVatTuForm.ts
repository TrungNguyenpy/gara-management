"use client"

import { useState } from "react"
import { VatTu } from "@/types/vattu"

const initialForm: VatTu = {
  tenvattu: "",
  dongia: 0,
  soluongton: 0,
}

export function useVatTuForm() {
  const [form, setForm] = useState<VatTu>(initialForm)
  const [editingId, setEditingId] = useState<number | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.type === "number"
          ? Number(e.target.value)
          : e.target.value,
    })
  }

  const handleEdit = (item: VatTu) => {
    setForm(item)
    setEditingId(item.mavattu || null)
  }

  const resetForm = () => {
    setForm(initialForm)
    setEditingId(null)
  }

  return {
    form,
    setForm,
    editingId,
    setEditingId,
    handleChange,
    handleEdit,
    resetForm,
  }
}