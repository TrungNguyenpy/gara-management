import { Edit3, Trash2 } from "lucide-react"
import { VatTu } from "@/types/vattu"

interface Props {
  item: VatTu
  onEdit: (item: VatTu) => void
  onDelete: (id: number) => void
}

export default function VatTuTableRow({
  item,
  onEdit,
  onDelete,
}: Props) {
  return (
    <tr className="group transition-colors hover:bg-indigo-50/30">
      <td className="px-6 py-4 font-bold text-slate-400">
        #{item.mavattu}
      </td>

      <td className="px-6 py-4 font-black text-slate-700">
        {item.tenvattu}
      </td>

      <td className="px-6 py-4 text-right font-black text-indigo-600">
        {Number(item.dongia).toLocaleString()}
        <span className="ml-1 text-[10px] font-normal text-slate-400">
          đ
        </span>
      </td>

      <td className="px-6 py-4 text-center">
        <span
          className={`rounded-full px-3 py-1 text-[11px] font-black ${
            item.soluongton < 5
              ? "bg-rose-100 text-rose-600"
              : "bg-emerald-100 text-emerald-600"
          }`}
        >
          {item.soluongton}
        </span>
      </td>

      <td className="px-6 py-4 text-right">
        <div className="flex justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={() => onEdit(item)}
            className="rounded-xl p-2 text-blue-500 transition-all hover:bg-blue-50"
          >
            <Edit3 size={16} />
          </button>

          <button
            onClick={() => onDelete(item.mavattu!)}
            className="rounded-xl p-2 text-rose-500 transition-all hover:bg-rose-50"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  )
}