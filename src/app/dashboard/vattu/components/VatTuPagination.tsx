import { ChevronLeft, ChevronRight } from "lucide-react"

interface Props {
  page: number
  totalPages: number
  onPrev: () => void
  onNext: () => void
}

export default function VatTuPagination({ page, totalPages, onPrev, onNext }: Props) {
  return (
    <div className="flex items-center justify-between border-t border-slate-100 bg-white px-6 py-3">
      <p className="text-xs text-slate-400">
        Trang <span className="font-semibold text-slate-600">{page}</span> /{" "}
        <span className="font-semibold text-slate-600">{totalPages || 1}</span>
      </p>

      <div className="flex items-center gap-1">
        <button
          disabled={page === 1}
          onClick={onPrev}
          className="flex items-center justify-center w-7 h-7 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={13} />
        </button>

        <button
          disabled={page >= totalPages}
          onClick={onNext}
          className="flex items-center justify-center w-7 h-7 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={13} />
        </button>
      </div>
    </div>
  )
}