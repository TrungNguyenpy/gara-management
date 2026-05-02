import { supabase } from "@/lib/supabaseClient"

// GET ALL
export const getVatTu = (page: number, limit: number) => {
  const from = (page - 1) * limit
  const to = from + limit - 1

  return supabase
    .from("vattuphutung")
    .select("*", { count: "exact" }) // 👈 lấy tổng số dòng
    .range(from, to)
    .order("mavattu")
}

// CREATE
export const createVatTu = (data: any) =>
  supabase.from("vattuphutung").insert(data)

// UPDATE
export const updateVatTu = (id: number, data: any) =>
  supabase.from("vattuphutung").update(data).eq("mavattu", id)

// DELETE
export const deleteVatTu = (id: number) =>
  supabase.from("vattuphutung").delete().eq("mavattu", id)

