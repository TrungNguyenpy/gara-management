import { supabase } from "@/lib/supabaseClient"
import { PhieuThuData } from "@/app/dashboard/phieu/phieuthu/components/PhieuThuPrint"

// Sinh mã phiếu dạng PT-YYYYMMDD-XXXX
function genSoPhieu(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "")
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `PT-${date}-${rand}`
}

export const createPhieuThu = async (
  bienso: string,
  sotienthu: number,
  nguoithu?: string,
  ghichu?: string
): Promise<PhieuThuData> => {

  // 1. Lấy thông tin xe
  const { data: xe, error: xeError } = await supabase
    .from("xe")
    .select("tienno, tenchuxe, dienthoai")
    .eq("bienso", bienso)
    .single()

  if (xeError || !xe) throw new Error("Không tìm thấy xe")

  // 2. Kiểm tra số tiền
  if (sotienthu > xe.tienno) {
    throw new Error("Số tiền thu vượt quá tiền nợ")
  }

  const sophieu      = genSoPhieu()
  const ngayLap      = new Date().toISOString()
  const tiennobefore = xe.tienno
  const tiennoafter  = xe.tienno - sotienthu

  // 3. Tạo phiếu thu — lưu đầy đủ thông tin
  const { error: insertError } = await supabase
    .from("phieuthutien")
    .insert({
      sophieu,
      bienso,
      tenchuxe:     xe.tenchuxe,
      dienthoai:    xe.dienthoai,

      sotienthu,
      tiennobefore,
      tiennoafter,
      nguoithu:     nguoithu ?? null,
      ghichu:       ghichu ?? null,
      // ngaythutien tự điền bởi default now() trong DB
    })

  if (insertError) throw insertError

  // 4. Trừ nợ
  const { error: rpcError } = await supabase.rpc("tru_tien_no", {
    p_bienso: bienso,
    p_sotien: sotienthu,
  })

  if (rpcError) throw rpcError

  // 5. Trả về dữ liệu phiếu để dùng khi in
  return {
    soPhieu:       sophieu,
    ngayLap,
    tenchuxe:      xe.tenchuxe,
    bienso,
    dienthoai:     xe.dienthoai,

    soTienThu:     sotienthu,
    tienNoCu:      tiennobefore,
    tienNoConLai:  tiennoafter,
    nguoiThu:      nguoithu,
    ghiChu:        ghichu,
  }
}

export const fetchPhieuThuList = async (): Promise<PhieuThuData[]> => {
  const { data, error } = await supabase
    .from("phieuthutien")
    .select("sophieu, ngaythutien, tenchuxe, bienso, dienthoai, sotienthu, tiennobefore, tiennoafter, nguoithu, ghichu")
    .order("ngaythutien", { ascending: false })

  if (error) throw error

  return (data || []).map((row) => ({
    soPhieu:      row.sophieu      ?? "",
    ngayLap:      row.ngaythutien  ?? new Date().toISOString(),
    tenchuxe:     row.tenchuxe     ?? "",
    bienso:       row.bienso       ?? "",
    dienthoai:    row.dienthoai    ?? "",
    soTienThu:    row.sotienthu    ?? 0,
    tienNoCu:     row.tiennobefore ?? 0,
    tienNoConLai: row.tiennoafter  ?? 0,
    nguoiThu:     row.nguoithu,
    ghiChu:       row.ghichu,
  }))
}