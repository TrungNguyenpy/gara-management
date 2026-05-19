import { supabase } from "@/lib/supabaseClient"
import { VatTu } from "@/types/vattu"

type FilterStatus = "all" | "low" | "ok"

export const getVatTu = async (
  page: number,
  limit: number,
  search: string = "",
  filterStatus: FilterStatus = "all"
) => {
  const from = (page - 1) * limit
  const to = from + limit - 1

  let query = supabase
    .from("vattuphutung")
    .select("*", { count: "exact" })

  // SEARCH
  if (search.trim()) {
    query = query.ilike("tenvattu", `%${search}%`)
  }

  // FILTER
  if (filterStatus === "low") {
    query = query.lte("soluongton", 10)
  }

  if (filterStatus === "ok") {
    query = query.gt("soluongton", 10)
  }

  const { data, error, count } = await query
    .range(from, to)
    .order("mavattu", { ascending: true })

  if (error) {
    throw error
  }

  return {
    data: data as VatTu[],
    count: count || 0,
  }
}

// CREATE
export const createVatTu = async (data: VatTu) => {
  const { error } = await supabase
    .from("vattuphutung")
    .insert(data)

  if (error) throw error
}

// UPDATE
export const updateVatTu = async (
  id: number,
  data: VatTu
) => {
  const { error } = await supabase
    .from("vattuphutung")
    .update(data)
    .eq("mavattu", id)

  if (error) throw error
}

// DELETE
export const deleteVatTu = async (id: number) => {
  const { error } = await supabase
    .from("vattuphutung")
    .delete()
    .eq("mavattu", id)

  if (error) throw error
}