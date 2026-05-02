"use client"

import { useState, useRef, useEffect } from "react"
import { Check, Search, ChevronDown } from "lucide-react"

interface Option {
  value: string | number
  label: string
}

interface ComboboxProps {
  options: Option[]
  value: string | number
  onChange: (value: string | number) => void
  placeholder?: string
}

export default function Combobox({ options, value, onChange, placeholder = "Tìm kiếm..." }: ComboboxProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const containerRef = useRef<HTMLDivElement>(null)

  // Tìm label tương ứng với value đang chọn
  const selectedOption = options.find((opt) => opt.value === value)

  // Đóng dropdown khi bấm ra ngoài
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Lọc danh sách dựa trên từ khóa tìm kiếm
  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="relative" ref={containerRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-[11px] font-bold text-slate-700 shadow-sm flex items-center justify-between hover:border-blue-300 transition-all focus:ring-2 focus:ring-blue-500/10 outline-none"
      >
        <span className={selectedOption ? "text-slate-700" : "text-slate-400 font-medium"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Ô Search bên trong Dropdown */}
          <div className="p-2 border-b border-slate-50 flex items-center gap-2 bg-slate-50/50">
            <Search className="w-3.5 h-3.5 text-slate-400 ml-2" />
            <input
              autoFocus
              type="text"
              className="w-full bg-transparent border-none focus:ring-0 text-[11px] font-bold text-slate-600 placeholder:text-slate-300 py-1"
              placeholder="Gõ tên để lọc..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* List Options */}
          <div className="max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 p-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <div
                  key={opt.value}
                  onClick={() => {
                    onChange(opt.value)
                    setIsOpen(false)
                    setSearchTerm("")
                  }}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl cursor-pointer text-[11px] font-bold transition-all ${
                    value === opt.value
                      ? "bg-blue-600 text-white"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  {opt.label}
                  {value === opt.value && <Check className="w-3 h-3" />}
                </div>
              ))
            ) : (
              <div className="px-3 py-4 text-center text-[10px] font-bold text-slate-400 italic">
                Không tìm thấy dữ liệu
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}