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
  // Kiểm tra giới hạn trước khi tạo
  const limitStatus = await checkVehicleLimit();
  if (!limitStatus.canAdd) {
    throw new Error(limitStatus.message);
  }

  return await supabase.from("xe").insert([xe]);
}

// DELETE
export const deleteXe = async (bienso: string) => {
  return await supabase.from("xe").delete().eq("bienso", bienso)
}

// UPDATE
export const updateXe = async (bienso: string, data: any) => {
  return await supabase.from("xe").update(data).eq("bienso", bienso)
}



/**
 * Kiểm tra xem có thể tiếp nhận thêm xe trong ngày hôm nay không
 * @returns {Promise<{ canAdd: boolean, message?: string }>}
 */export async function checkVehicleLimit() {
  const today = new Date().toISOString().split('T')[0];

  // Lấy tham số số xe tối đa
  const { data: thamSo, error: thamSoError } = await supabase
    .from('thamso')
    .select('giatri')
    .eq('tenthamso', 'SoXeToiDaNgay')
    .single();

  if (thamSoError) {
    console.log(thamSoError);
    throw new Error("Lỗi lấy tham số");
  }

  const maxVehicles = thamSo?.giatri || 30;

  // Đếm số xe trong ngày
  const { count, error } = await supabase
    .from('xe')
    .select('*', {
      count: 'exact',
      head: true,
    })
    .gte('ngaytiepnhan', `${today}T00:00:00`)
    .lt('ngaytiepnhan', `${today}T23:59:59`);

  if (error) {
    console.log(error);
    throw new Error("Lỗi kiểm tra số lượng xe");
  }

  // Kiểm tra giới hạn
  if ((count || 0) >= maxVehicles) {
    return {
      canAdd: false,
      message: `Đã đạt giới hạn tiếp nhận xe trong ngày (${maxVehicles} xe).`
    };
  }

  return {
    canAdd: true
  };
}