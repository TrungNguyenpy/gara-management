import { supabase } from "@/lib/supabaseClient"

// GET ALL
export const getAllThamSo = async () => {
  return await supabase
    .from("thamso")
    .select("*")
    .order("mathamso")
}

// UPDATE
export const updateThamSo = async (
  mathamso: number,
  giatri: number
) => {
  return await supabase
    .from("thamso")
    .update({ giatri })
    .eq("mathamso", mathamso)
}