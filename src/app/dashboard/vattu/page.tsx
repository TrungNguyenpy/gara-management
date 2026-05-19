"use client"

import { useState } from "react"

import VatTuHeader from "./components/VatTuHeader"
import VatTuToolbar from "./components/VatTuToolbar"
import VatTuForm from "./components/VatTuForm"
import VatTuTable from "./components/VatTuTable"
import VatTuPagination from "./components/VatTuPagination"

import { useVatTu } from "./hooks/useVatTu"
import { useVatTuForm } from "./hooks/useVatTuForm"

export default function VatTuPage() {
  const {
    page,
    setPage,
    totalPages,
    total,
    list,
    loading,
    search,
    setSearch,
    filterStatus,
    setFilterStatus,
    createItem,
    updateItem,
    deleteItem,
  } = useVatTu()

  const { form, editingId, handleChange, handleEdit, resetForm } = useVatTuForm()

  const [formOpen, setFormOpen] = useState(false)

  const handleAdd = () => {
    resetForm()
    setFormOpen(true)
  }

  const handleEditItem = (item: Parameters<typeof handleEdit>[0]) => {
    handleEdit(item)
    setFormOpen(true)
  }

  const handleClose = () => {
    resetForm()
    setFormOpen(false)
  }

  const handleSubmit = async () => {
    if (!form.tenvattu) {
      return alert("Vui lòng nhập tên vật tư")
    }

    try {
      if (editingId) {
        await updateItem(editingId, form)
      } else {
        await createItem(form)
      }
      handleClose()
    } catch {
      alert("Lỗi thao tác hệ thống")
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Bạn chắc chắn muốn xóa phụ tùng này?")) return
    await deleteItem(id)
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <VatTuHeader
            search={search}
            onSearchChange={setSearch}
            onAdd={handleAdd}
          />

          <VatTuToolbar
            list={list}
            totalItems={total}
            filterStatus={filterStatus}
            onFilterChange={setFilterStatus}
          />

          <VatTuForm
            form={form}
            editingId={editingId}
            isOpen={formOpen}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onClose={handleClose}
          />

          <VatTuTable
            list={list}
            loading={loading}
            onEdit={handleEditItem}
            onDelete={handleDelete}
          />

          <VatTuPagination
            page={page}
            totalPages={totalPages}
            onPrev={() => setPage(page - 1)}
            onNext={() => setPage(page + 1)}
          />
        </div>
      </div>
    </div>
  )
}