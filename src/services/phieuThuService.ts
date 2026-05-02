import { supabase } from "@/lib/supabaseClient"

export const createPhieuThu = async (
  bienso: string,
  sotienthu: number
) => {
  // 1. lấy tiền nợ hiện tại
  const { data: xe } = await supabase
    .from("xe")
    .select("tienno, tenchuxe, dienthoai")
    .eq("bienso", bienso)
    .single()

  if (!xe) throw new Error("Không tìm thấy xe")

  // 2. kiểm tra QĐ4
  if (sotienthu > xe.tienno) {
    throw new Error("Số tiền thu vượt quá tiền nợ")
  }

  // 3. tạo phiếu thu
  const { error } = await supabase
    .from("phieuthutien")
    .insert({
      bienso,
      sotienthu,
    })

  if (error) throw error

  // 4. trừ nợ
  await supabase.rpc("tru_tien_no", {
    p_bienso: bienso,
    p_sotien: sotienthu,
  })

  return true
}