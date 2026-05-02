import { supabase } from "@/lib/supabaseClient"

// GET
export const getAllXe = async () => {
  return await supabase.from("xe").select("*")
}

export const getAllHieuXe = async () => {
  return await supabase.from("hieuxe").select("*")
}

// CREATE
export const createXe = async (xe: any) => {
  return await supabase.from("xe").insert([xe])
}

// DELETE
export const deleteXe = async (bienso: string) => {
  return await supabase.from("xe").delete().eq("bienso", bienso)
}

// UPDATE
export const updateXe = async (bienso: string, data: any) => {
  return await supabase.from("xe").update(data).eq("bienso", bienso)
}

