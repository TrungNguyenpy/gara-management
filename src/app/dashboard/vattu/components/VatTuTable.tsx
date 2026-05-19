import { VatTu } from "@/types/vattu"
import VatTuTableRow from "./VatTuTableRow"
import VatTuLoading from "./VatTuLoading"
import VatTuEmpty from "./VatTuEmpty"

interface Props {
  list: VatTu[]
  loading: boolean
  onEdit: (item: VatTu) => void
  onDelete: (id: number) => void
}

const columns = [
  { label: "Mã", align: "left" },
  { label: "Tên phụ tùng", align: "left" },
  { label: "Đơn giá", align: "right" },
  { label: "Tồn kho", align: "center" },
  { label: "Trạng thái", align: "center" },
  { label: "Thao tác", align: "right" },
]

export default function VatTuTable({ list, loading, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {columns.map((col) => (
              <th
                key={col.label}
                className={`px-6 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 text-${col.align}`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <VatTuLoading />
          ) : list.length === 0 ? (
            <VatTuEmpty />
          ) : (
            list.filter(Boolean).map((item) => (
              <VatTuTableRow
                key={item.mavattu}
                item={item}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}