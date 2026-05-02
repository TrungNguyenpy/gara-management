import { supabase } from "@/lib/supabaseClient"

// ============================================================
// GET
// ============================================================

export const getXe = () =>
  supabase.from("xe").select("*")

export const getVatTu = () =>
  supabase.from("vattuphutung").select("*")

export const getTienCong = () =>
  supabase.from("tiencong").select("*")

export const getPhieuSuaChua = () =>
  supabase
    .from("phieusuachua")
    .select(`
      *,
      xe (bienso, tenchuxe)
    `)
    .order("ngaysuachua", { ascending: false })

export const getChiTietPhieu = (maphieusc: number) =>
  supabase
    .from("ct_phieusuachua")
    .select(`
      *,
      vattuphutung (tenvattu),
      tiencong (tennoidung)
    `)
    .eq("maphieusc", maphieusc)

// ============================================================
// CREATE
// ============================================================

export const createPhieuSuaChua = async (
  bienso: string,
  items: any[],
  vatTuList: any[],
  tienCongList: any[]
) => {
  // 1. Tính tổng tiền
  const tongtien = items.reduce((sum, item) => {
    const vt = vatTuList.find((v) => v.mavattu == item.mavattu)
    const tc = tienCongList.find((t) => t.matiencong == item.matiencong)
    return sum + ((vt?.dongia || 0) * item.soluong + (tc?.chiphi || 0))
  }, 0)

  // 2. Tạo phiếu
  const { data: phieu, error } = await supabase
    .from("phieusuachua")
    .insert({ bienso, tongtien })
    .select()
    .single()

  if (error) throw error

  // 3. Tạo chi tiết
  const details = items.map((item) => {
    const vt = vatTuList.find((v) => v.mavattu == item.mavattu)
    const tc = tienCongList.find((t) => t.matiencong == item.matiencong)
    const vtPrice = vt?.dongia || 0
    const tcPrice = tc?.chiphi || 0

    return {
      maphieusc: phieu.maphieusc,
      mavattu: item.mavattu,
      soluong: item.soluong,
      dongiasc: vtPrice,
      matiencong: item.matiencong,
      tiencongsc: tcPrice,
      thanhtien: vtPrice * item.soluong + tcPrice,
    }
  })

  // 4. Insert chi tiết
  const { error: detailError } = await supabase
    .from("ct_phieusuachua")
    .insert(details)

  if (detailError) throw detailError

  // 5. Trừ tồn kho
  const vatTuMap: Record<number, number> = {}

  items.forEach((item) => {
    if (!item.mavattu) return
    vatTuMap[item.mavattu] = (vatTuMap[item.mavattu] || 0) + item.soluong
  })

  for (const mavattu in vatTuMap) {
    const mavattuNum = Number(mavattu)
    const vt = vatTuList.find((v) => v.mavattu == mavattuNum)

    if (!vt) throw new Error(`Không tìm thấy vật tư ID: ${mavattu}`)

    const newSoLuong = vt.soluongton - vatTuMap[mavattuNum]

    if (newSoLuong < 0) throw new Error(`Không đủ tồn kho: ${vt.tenvattu}`)

    const { error: stockError } = await supabase
      .from("vattuphutung")
      .update({ soluongton: newSoLuong })
      .eq("mavattu", mavattuNum)

    if (stockError) throw new Error(`Trừ kho thất bại cho vật tư: ${vt.tenvattu}`)
  }

  // 6. Cộng tiền nợ
  const { error: debtError } = await supabase.rpc("cong_tien_no", {
    p_bienso: bienso,
    p_sotien: tongtien,
  })

  if (debtError) {
    throw new Error("Cộng tiền nợ thất bại")
  }
    return phieu
}

// ============================================================
// UPDATE
// ============================================================
export const updatePhieuSuaChua = async (
  maphieusc: number,
  bienso: string,
  items: any[],
  vatTuList: any[],
  tienCongList: any[]
) => {
  // 1. Lấy chi tiết cũ + tongtien cũ của phiếu
  const [
    { data: oldDetails, error: oldError },
    { data: phieuCu, error: phieuCuError },
  ] = await Promise.all([
    supabase.from("ct_phieusuachua").select("*").eq("maphieusc", maphieusc),
    supabase.from("phieusuachua").select("tongtien").eq("maphieusc", maphieusc).single(),
  ])

  if (oldError || !oldDetails) throw new Error("Không thể lấy chi tiết phiếu cũ")
  if (phieuCuError || !phieuCu) throw new Error("Không thể lấy thông tin phiếu cũ")

  const tongtienCu: number = phieuCu.tongtien

  // 2. Hoàn kho — fetch tồn kho thực tế từ DB (tránh stale data)
  const restoreMap: Record<number, number> = {}

  oldDetails.forEach((item) => {
    if (!item.mavattu) return
    restoreMap[item.mavattu] = (restoreMap[item.mavattu] || 0) + item.soluong
  })

  for (const mavattu in restoreMap) {
    const mavattuNum = Number(mavattu)

    const { data: vtRow, error: fetchErr } = await supabase
      .from("vattuphutung")
      .select("soluongton")
      .eq("mavattu", mavattuNum)
      .single()

    if (fetchErr || !vtRow) throw new Error(`Không tìm thấy vật tư ID: ${mavattu} khi hoàn kho`)

    const { error: restoreErr } = await supabase
      .from("vattuphutung")
      .update({ soluongton: vtRow.soluongton + restoreMap[mavattuNum] })
      .eq("mavattu", mavattuNum)

    if (restoreErr) throw new Error(`Hoàn kho thất bại cho vật tư ID: ${mavattu}`)
  }

  // 3. Xóa chi tiết cũ
  const { error: deleteError } = await supabase
    .from("ct_phieusuachua")
    .delete()
    .eq("maphieusc", maphieusc)

  if (deleteError) throw new Error("Xóa chi tiết cũ thất bại")

  // 4. Tính tổng tiền mới
  const tongtienMoi = items.reduce((sum, item) => {
    const vt = vatTuList.find((v) => v.mavattu == item.mavattu)
    const tc = tienCongList.find((t) => t.matiencong == item.matiencong)
    return sum + ((vt?.dongia || 0) * item.soluong + (tc?.chiphi || 0))
  }, 0)

  // 5. Update phiếu
  const { error: updateError } = await supabase
    .from("phieusuachua")
    .update({ bienso, tongtien: tongtienMoi })
    .eq("maphieusc", maphieusc)

  if (updateError) throw new Error("Cập nhật phiếu thất bại")

  // 6. Insert chi tiết mới
  const details = items.map((item) => {
    const vt = vatTuList.find((v) => v.mavattu == item.mavattu)
    const tc = tienCongList.find((t) => t.matiencong == item.matiencong)
    const vtPrice = vt?.dongia || 0
    const tcPrice = tc?.chiphi || 0

    return {
      maphieusc,
      mavattu: item.mavattu,
      soluong: item.soluong,
      dongiasc: vtPrice,
      matiencong: item.matiencong,
      tiencongsc: tcPrice,
      thanhtien: vtPrice * item.soluong + tcPrice,
    }
  })

  const { error: insertError } = await supabase
    .from("ct_phieusuachua")
    .insert(details)

  if (insertError) throw new Error("Thêm chi tiết mới thất bại")

  // 7. Trừ kho mới
  const vatTuMap: Record<number, number> = {}

  items.forEach((item) => {
    if (!item.mavattu) return
    vatTuMap[item.mavattu] = (vatTuMap[item.mavattu] || 0) + item.soluong
  })

  for (const mavattu in vatTuMap) {
    const mavattuNum = Number(mavattu)
    const vt = vatTuList.find((v) => v.mavattu == mavattuNum)

    if (!vt) throw new Error(`Không tìm thấy vật tư ID: ${mavattu}`)

    const newSoLuong = vt.soluongton - vatTuMap[mavattuNum]

    if (newSoLuong < 0) throw new Error(`Không đủ tồn kho: ${vt.tenvattu}`)

    const { error: deductErr } = await supabase
      .from("vattuphutung")
      .update({ soluongton: newSoLuong })
      .eq("mavattu", mavattuNum)

    if (deductErr) throw new Error(`Trừ kho thất bại cho vật tư: ${vt.tenvattu}`)
  }

  // 8. Điều chỉnh tiền nợ theo chênh lệch
  const chenhlech = tongtienMoi - tongtienCu

  if (chenhlech > 0) {
    // Phiếu mới đắt hơn → cộng thêm chênh lệch vào nợ
    const { error: debtError } = await supabase.rpc("cong_tien_no", {
      p_bienso: bienso,
      p_sotien: chenhlech,
    })
    if (debtError) throw new Error("Cộng tiền nợ thất bại")

  } else if (chenhlech < 0) {
    // Phiếu mới rẻ hơn → trừ bớt chênh lệch khỏi nợ
    const { error: debtError } = await supabase.rpc("tru_tien_no", {
      p_bienso: bienso,
      p_sotien: Math.abs(chenhlech),
    })
    if (debtError) throw new Error("Trừ tiền nợ thất bại")
  }
  // chenhlech === 0 → không thay đổi nợ
}
